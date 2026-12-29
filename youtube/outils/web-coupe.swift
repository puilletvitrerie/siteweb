// Version web légère (H.264 720 px de large, AAC 128 kb/s) d'une vidéo dont on retire un passage, pour le site.
// Sert à enlever « le lien dans ma bio » (vrai sur Instagram, faux sur le site) en gardant « Et voilà le résultat » et le plan final.
// usage : web-coupe <entrée> <sortie.mp4> <kbps> <image> <son>
//   image : passages gardés, mis bout à bout, ex. 0:27.29,29.767:32.24
//   son   : passages gardés, posés à un instant de la nouvelle vidéo, ex. 0:27.13@0,31.79:32.71@27.53 (silence entre les deux)
import AVFoundation
let a = CommandLine.arguments
func t(_ s: Double) -> CMTime { CMTime(seconds: s, preferredTimescale: 48000) }
let kbps = Int(a[3])!
let src = AVURLAsset(url: URL(fileURLWithPath: a[1]))
let svt = src.tracks(withMediaType: .video).first!, sat = src.tracks(withMediaType: .audio).first!
let comp = AVMutableComposition()
let vt = comp.addMutableTrack(withMediaType: .video, preferredTrackID: kCMPersistentTrackID_Invalid)!
let at = comp.addMutableTrack(withMediaType: .audio, preferredTrackID: kCMPersistentTrackID_Invalid)!
vt.preferredTransform = svt.preferredTransform
var fin = CMTime.zero
for p in a[4].split(separator: ",") {
  let b = p.split(separator: ":").map { Double($0)! }
  let r = CMTimeRange(start: t(b[0]), end: min(t(b[1]), svt.timeRange.end))
  try! vt.insertTimeRange(r, of: svt, at: fin); fin = fin + r.duration
}
let prm = AVMutableAudioMixInputParameters(track: at)
let fondu = t(0.015)
for p in a[5].split(separator: ",") {
  let q = p.split(separator: "@"), b = q[0].split(separator: ":").map { Double($0)! }, pos = t(Double(q[1])!)
  let r = CMTimeRange(start: t(b[0]), end: min(t(b[1]), sat.timeRange.end))
  if pos > at.timeRange.end { at.insertEmptyTimeRange(CMTimeRange(start: at.timeRange.end, end: pos)) }
  try! at.insertTimeRange(r, of: sat, at: pos)
  if pos > .zero { prm.setVolumeRamp(fromStartVolume: 0, toEndVolume: 1, timeRange: CMTimeRange(start: pos, duration: fondu)) }
  prm.setVolumeRamp(fromStartVolume: 1, toEndVolume: 0, timeRange: CMTimeRange(start: pos + r.duration - fondu, duration: fondu))
}
let mix = AVMutableAudioMix(); mix.inputParameters = [prm]
let ns = svt.naturalSize, scale = 720.0 / Double(min(ns.width, ns.height))
let w = Int((Double(ns.width) * scale / 2).rounded()) * 2, h = Int((Double(ns.height) * scale / 2).rounded()) * 2
let out = URL(fileURLWithPath: a[2]); try? FileManager.default.removeItem(at: out)
let reader = try! AVAssetReader(asset: comp), writer = try! AVAssetWriter(outputURL: out, fileType: .mp4)
writer.shouldOptimizeForNetworkUse = true
let vo = AVAssetReaderTrackOutput(track: vt, outputSettings: [kCVPixelBufferPixelFormatTypeKey as String: kCVPixelFormatType_420YpCbCr8BiPlanarVideoRange])
let ao = AVAssetReaderAudioMixOutput(audioTracks: [at], audioSettings: [AVFormatIDKey: kAudioFormatLinearPCM]); ao.audioMix = mix
reader.add(vo); reader.add(ao)
let vi = AVAssetWriterInput(mediaType: .video, outputSettings: [AVVideoCodecKey: AVVideoCodecType.h264, AVVideoWidthKey: w, AVVideoHeightKey: h, AVVideoScalingModeKey: AVVideoScalingModeResizeAspectFill,
  AVVideoCompressionPropertiesKey: [AVVideoAverageBitRateKey: kbps * 1000, AVVideoProfileLevelKey: AVVideoProfileLevelH264HighAutoLevel, AVVideoMaxKeyFrameIntervalKey: 60]])
vi.transform = svt.preferredTransform; vi.expectsMediaDataInRealTime = false
let ai = AVAssetWriterInput(mediaType: .audio, outputSettings: [AVFormatIDKey: kAudioFormatMPEG4AAC, AVNumberOfChannelsKey: 2, AVSampleRateKey: 48000, AVEncoderBitRateKey: 128000])
writer.add(vi); writer.add(ai)
reader.startReading(); writer.startWriting(); writer.startSession(atSourceTime: .zero)
let g = DispatchGroup()
func pump(_ i: AVAssetWriterInput, _ o: AVAssetReaderOutput, _ q: String) {
  g.enter()
  i.requestMediaDataWhenReady(on: DispatchQueue(label: q)) {
    while i.isReadyForMoreMediaData { if let sb = o.copyNextSampleBuffer() { i.append(sb) } else { i.markAsFinished(); g.leave(); return } }
  }
}
pump(vi, vo, "v"); pump(ai, ao, "a"); g.wait()
writer.endSession(atSourceTime: fin)
let sem = DispatchSemaphore(value: 0); writer.finishWriting { sem.signal() }; sem.wait()
print(writer.status == .completed && reader.status == .completed ? "ok \(w)x\(h) \(String(format: "%.2f", fin.seconds)) s" : "erreur \(String(describing: writer.error)) \(String(describing: reader.error))")
