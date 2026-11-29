#!/usr/bin/env python3
"""
SELECTION MAFIA – Mission Se Achievement Tak
Zero-Budget Time-Synced Female Hindi Voiceover Generator & Auto-Mixer
for: selection_mafia_mpsc_power_ladder.mp4 (42.0 seconds)

Fixed Edition:
- Preserves exact slide timestamps (0.15s, 3.60s, 9.10s, 14.60s, 20.10s, 25.60s, 31.10s, 36.70s)
- Trims leading/trailing TTS silence and paces each Hindi line cleanly inside its 3.2s / 5.15s slot
  with ZERO overlapping voices and broadcast -16 LUFS loudness normalization.

Outputs:
    1. mpsc_voiceover_female.mp3          (42.0s time-synced female voiceover)
    2. selection_mafia_mpsc_final.mp4     (if input MP4 is in same folder,
                                           auto-mixed with BGM ducking!)
"""

import asyncio
import os
import subprocess
import tempfile
import edge_tts

# Natural Indian Female Hindi Voice (Microsoft Edge Neural TTS)
# For Marathi version later, switch to: "mr-IN-AarohiNeural"
VOICE = "hi-IN-SwaraNeural"
RATE = "+20%"
PITCH = "+0Hz"

VIDEO_INPUT = "selection_mafia_mpsc_power_ladder.mp4"
VOICEOVER_OUT = "mpsc_voiceover_female.mp3"
FINAL_VIDEO_OUT = "selection_mafia_mpsc_final.mp4"
TOTAL_DURATION = 42.0

# Exact (start_sec, max_dur_sec, text) aligned with the 42.0s MPSC Power Ladder video:
# Slide 0:  0.00s -  3.50s | Hook
# Slide 1:  3.50s -  9.00s | Clerk-Typist (S-6, ₹19,900)
# Slide 2:  9.00s - 14.50s | Tax Assistant (S-8, ₹25,500)
# Slide 3: 14.50s - 20.00s | Sub-Inspector State Excise (S-12, ₹32,000)
# Slide 4: 20.00s - 25.50s | PSI & STI Group-B (S-14, ₹38,600)
# Slide 5: 25.50s - 31.00s | ASO Mantralaya (S-16, ₹44,900)
# Slide 6: 31.00s - 36.50s | Deputy Collector Rajyaseva (S-20, ₹56,100)
# Slide 7: 36.50s - 42.00s | Selection MAFIA CTA
SEGMENTS = [
    (
        0.15,
        3.20,
        "MPSC में किस पद की कितनी पावर और सैलरी है, आइए सीढ़ी देखें!",
    ),
    (
        3.60,
        5.15,
        "लिपिक-टंकलेखक: लेवल S6, बेसिक उन्नीस हज़ार नौ सौ और सरकारी दफ़्तर प्रबंधन।",
    ),
    (
        9.10,
        5.15,
        "कर सहाय्यक: लेवल S8, बेसिक पच्चीस हज़ार पाँच सौ और जीएसटी रिकॉर्ड जांच।",
    ),
    (
        14.60,
        5.15,
        "उत्पादन शुल्क दुय्यम निरीक्षक: लेवल S12, बत्तीस हज़ार बेसिक और छापेमारी अधिकार।",
    ),
    (
        20.10,
        5.15,
        "ग्रुप-बी PSI व STI: लेवल S14, अड़तीस हज़ार छह सौ बेसिक और दो-स्टार पावर।",
    ),
    (
        25.60,
        5.15,
        "सहायक कक्ष अधिकारी ASO: लेवल S16, चवालीस हज़ार नौ सौ बेसिक और मंत्रालय पोस्टिंग।",
    ),
    (
        31.10,
        5.15,
        "शिखर पर उपजिल्हाधिकारी: लेवल S20, छप्पन हज़ार एक सौ बेसिक और IAS तक का सफ़र।",
    ),
    (
        36.70,
        5.05,
        "सत्यापित सरकारी भर्ती के लिए अभी सब्सक्राइब करें Selection MAFIA — मिशन से अचीवमेंट तक!",
    ),
]


def get_audio_duration(path: str) -> float:
    out = subprocess.check_output(
        [
            "ffprobe",
            "-v",
            "error",
            "-show_entries",
            "format=duration",
            "-of",
            "default=noprint_wrappers=1:nokey=1",
            path,
        ],
        text=True,
    ).strip()
    return float(out)


def has_audio_stream(path: str) -> bool:
    out = subprocess.check_output(
        [
            "ffprobe",
            "-v",
            "error",
            "-select_streams",
            "a",
            "-show_entries",
            "stream=index",
            "-of",
            "csv=p=0",
            path,
        ],
        text=True,
    ).strip()
    return bool(out)


async def synthesize_segment(text: str, out_path: str) -> None:
    communicate = edge_tts.Communicate(text=text, voice=VOICE, rate=RATE, pitch=PITCH)
    await communicate.save(out_path)


async def build_voiceover() -> None:
    with tempfile.TemporaryDirectory() as tmpdir:
        seg_files = []
        print(f"Generating {len(SEGMENTS)} Hindi female voiceover segments using {VOICE}...")

        for idx, (start_s, max_dur, text) in enumerate(SEGMENTS):
            raw_mp3 = os.path.join(tmpdir, f"seg_{idx:02d}_raw.mp3")
            trim_wav = os.path.join(tmpdir, f"seg_{idx:02d}_trim.wav")
            fit_wav = os.path.join(tmpdir, f"seg_{idx:02d}_fit.wav")

            await synthesize_segment(text, raw_mp3)

            # Trim leading/trailing silence added by neural TTS so every millisecond counts
            subprocess.run(
                [
                    "ffmpeg",
                    "-y",
                    "-v",
                    "error",
                    "-i",
                    raw_mp3,
                    "-af",
                    (
                        "silenceremove=start_periods=1:start_silence=0.02:start_threshold=-45dB,"
                        "areverse,"
                        "silenceremove=start_periods=1:start_silence=0.05:start_threshold=-45dB,"
                        "areverse"
                    ),
                    "-ar",
                    "44100",
                    "-ac",
                    "1",
                    trim_wav,
                ],
                check=True,
            )

            dur = get_audio_duration(trim_wav)
            if dur > max_dur:
                tempo = dur / max_dur
                # FFmpeg atempo supports 0.5..2.0 per stage; chain safely if ever > 2.0
                if tempo <= 2.0:
                    tempo_filter = f"atempo={tempo:.4f}"
                else:
                    tempo_filter = f"atempo=1.5,atempo={tempo/1.5:.4f}"
                fade_start = max(0.0, max_dur - 0.04)
                af = f"{tempo_filter},atrim=0:{max_dur:.3f},afade=t=out:st={fade_start:.3f}:d=0.04"
            else:
                fade_start = max(0.0, dur - 0.04)
                af = f"afade=t=out:st={fade_start:.3f}:d=0.04"

            subprocess.run(
                [
                    "ffmpeg",
                    "-y",
                    "-v",
                    "error",
                    "-i",
                    trim_wav,
                    "-af",
                    af,
                    "-ar",
                    "44100",
                    "-ac",
                    "1",
                    fit_wav,
                ],
                check=True,
            )
            final_seg_dur = get_audio_duration(fit_wav)
            seg_files.append((start_s, fit_wav))
            print(
                f"  [{idx+1}/{len(SEGMENTS)}] start={start_s:5.2f}s | end={start_s+final_seg_dur:5.2f}s "
                f"| speech={dur:.2f}s -> fit={final_seg_dur:.2f}s (slot={max_dur:.2f}s)"
            )

        # Assemble all time-synced segments onto an exact 42.0s timeline
        cmd = ["ffmpeg", "-y", "-v", "error"]
        for _, path in seg_files:
            cmd += ["-i", path]

        filter_parts = []
        mix_labels = []
        for idx, (start_s, _) in enumerate(seg_files):
            delay_ms = int(round(start_s * 1000))
            lbl = f"s{idx}"
            filter_parts.append(f"[{idx}:a]adelay={delay_ms}|{delay_ms}[{lbl}]")
            mix_labels.append(f"[{lbl}]")

        filter_parts.append(
            f"{''.join(mix_labels)}amix=inputs={len(seg_files)}:normalize=0,"
            f"apad=whole_dur={TOTAL_DURATION},"
            f"atrim=0:{TOTAL_DURATION},"
            f"loudnorm=I=-16:TP=-1.5:LRA=11[out]"
        )

        cmd += [
            "-filter_complex",
            ";".join(filter_parts),
            "-map",
            "[out]",
            "-ar",
            "44100",
            "-ac",
            "2",
            "-c:a",
            "libmp3lame",
            "-b:a",
            "192k",
            VOICEOVER_OUT,
        ]
        subprocess.run(cmd, check=True)
        total_out = get_audio_duration(VOICEOVER_OUT)
        print(f"\nVoiceover ready: {VOICEOVER_OUT} ({total_out:.2f}s)")

    # Auto-mix into the MPSC Power Ladder video if present in same folder
    if os.path.exists(VIDEO_INPUT):
        print(f"Found {VIDEO_INPUT} — mixing female voiceover...")
        if has_audio_stream(VIDEO_INPUT):
            mix_cmd = [
                "ffmpeg",
                "-y",
                "-v",
                "error",
                "-i",
                VIDEO_INPUT,
                "-i",
                VOICEOVER_OUT,
                "-filter_complex",
                "[0:a]volume=0.22[bgm];[1:a]volume=1.15[vo];[bgm][vo]amix=inputs=2:duration=first:dropout_transition=2:normalize=0[aout]",
                "-map",
                "0:v",
                "-map",
                "[aout]",
                "-c:v",
                "copy",
                "-c:a",
                "aac",
                "-b:a",
                "192k",
                "-movflags",
                "+faststart",
                FINAL_VIDEO_OUT,
            ]
        else:
            mix_cmd = [
                "ffmpeg",
                "-y",
                "-v",
                "error",
                "-i",
                VIDEO_INPUT,
                "-i",
                VOICEOVER_OUT,
                "-map",
                "0:v",
                "-map",
                "1:a",
                "-c:v",
                "copy",
                "-c:a",
                "aac",
                "-b:a",
                "192k",
                "-shortest",
                "-movflags",
                "+faststart",
                FINAL_VIDEO_OUT,
            ]
        subprocess.run(mix_cmd, check=True)
        print(f"Final video with voiceover ready: {FINAL_VIDEO_OUT}")
    else:
        print(
            f"\nTip: Put '{VIDEO_INPUT}' in this same folder and run again to auto-create '{FINAL_VIDEO_OUT}'."
        )


if __name__ == "__main__":
    asyncio.run(build_voiceover())
