// Version web légère d'une vidéo (H.264 720 px de large, ~2,5 Mb/s, AAC 128 kb/s) pour le site.
// usage : swift web.swift <entrée> <sortie.mp4> [kbps=2500]
import AVFoundation
let a = CommandLine.arguments
let kbps = a.count > 3 ? Int(a[3])! : 2500
let asset = AVURLAsset(url: URL(fileURLWithPath: a[1]))
let vt = asset.tracks(withMediaType: .video).first!, at = asset.tracks(withMediaType: .audio).first
let ns = vt.naturalSize
let scale = 720.0 / Double(min(ns.width, ns.height))
let w = Int((Double(ns.width) * scale / 2).rounded()) * 2, h = Int((Double(ns.height) * scale / 2).rounded()) * 2
let out = URL(fileURLWithPath: a[2]); try? FileManager.default.removeItem(at: out)
let reader = try! AVAssetReader(asset: asset), writer = try! AVAssetWriter(outputURL: out, fileType: .mp4)
writer.shouldOptimizeForNetworkUse = true
let vo = AVAssetReaderTrackOutput(track: vt, outputSettings: [kCVPixelBufferPixelFormatTypeKey as String: kCVPixelFormatType_420YpCbCr8BiPlanarVideoRange])
reader.add(vo)
let vi = AVAssetWriterInput(mediaType: .video, outputSettings: [AVVideoCodecKey: AVVideoCodecType.h264, AVVideoWidthKey: w, AVVideoHeightKey: h, AVVideoScalingModeKey: AVVideoScalingModeResizeAspectFill,
  AVVideoCompressionPropertiesKey: [AVVideoAverageBitRateKey: kbps * 1000, AVVideoProfileLevelKey: AVVideoProfileLevelH264HighAutoLevel, AVVideoMaxKeyFrameIntervalKey: 60]])
vi.transform = vt.preferredTransform; vi.expectsMediaDataInRealTime = false
writer.add(vi)
var ao: AVAssetReaderTrackOutput? = nil, ai: AVAssetWriterInput? = nil
if let at = at {
  ao = AVAssetReaderTrackOutput(track: at, outputSettings: [AVFormatIDKey: kAudioFormatLinearPCM]); reader.add(ao!)
  ai = AVAssetWriterInput(mediaType: .audio, outputSettings: [AVFormatIDKey: kAudioFormatMPEG4AAC, AVNumberOfChannelsKey: 2, AVSampleRateKey: 48000, AVEncoderBitRateKey: 128000]); writer.add(ai!)
}
reader.startReading(); writer.startWriting(); writer.startSession(atSourceTime: .zero)
let g = DispatchGroup()
func pump(_ i: AVAssetWriterInput, _ o: AVAssetReaderTrackOutput, _ q: String) {
  g.enter()
  i.requestMediaDataWhenReady(on: DispatchQueue(label: q)) {
    while i.isReadyForMoreMediaData { if let sb = o.copyNextSampleBuffer() { i.append(sb) } else { i.markAsFinished(); g.leave(); return } }
  }
}
pump(vi, vo, "v"); if let ai = ai, let ao = ao { pump(ai, ao, "a") }
g.wait()
let sem = DispatchSemaphore(value: 0); writer.finishWriting { sem.signal() }; sem.wait()
print(writer.status == .completed ? "ok \(w)x\(h)" : "erreur \(String(describing: writer.error))")
