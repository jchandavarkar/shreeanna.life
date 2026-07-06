#!/usr/bin/env python3
"""
Transcribe YouTube videos or local audio files using OpenAI Whisper.
Usage:
  python3 tools/transcribe.py <YouTube-URL>
  python3 tools/transcribe.py <YouTube-URL> --model medium
  python3 tools/transcribe.py audio.mp3

Models (larger = more accurate, slower):
  tiny   — fastest, ~good enough for English
  base   — good balance
  small  — recommended for Indian-accented English
  medium — best quality, ~10 min/hr audio on M1 Mac
"""

import sys, os, subprocess, textwrap, datetime

def main():
    if len(sys.argv) < 2:
        print(__doc__)
        sys.exit(1)

    source = sys.argv[1]
    model  = "small"   # default — good for Indian-accented English
    for i, arg in enumerate(sys.argv):
        if arg == "--model" and i+1 < len(sys.argv):
            model = sys.argv[i+1]

    audio_file = source

    # Download from YouTube if URL
    if source.startswith("http"):
        print(f"\n▶  Downloading audio from:\n   {source}\n")
        safe_name = "".join(c if c.isalnum() else "_" for c in source[-40:])
        audio_file = f"/tmp/khadar_{safe_name}.mp3"
        result = subprocess.run([
            "yt-dlp",
            "--extract-audio",
            "--audio-format", "mp3",
            "--audio-quality", "0",
            "--output", audio_file,
            "--no-playlist",
            source
        ], capture_output=True, text=True)
        if result.returncode != 0:
            print("❌  Download failed:\n", result.stderr)
            sys.exit(1)
        # yt-dlp may append extension
        if not os.path.exists(audio_file):
            for f in os.listdir("/tmp"):
                if f.startswith("khadar_") and safe_name[:20] in f:
                    audio_file = f"/tmp/{f}"
                    break
        print(f"✅  Downloaded: {audio_file}\n")

    if not os.path.exists(audio_file):
        print(f"❌  File not found: {audio_file}")
        sys.exit(1)

    print(f"🎙️  Transcribing with Whisper model '{model}'...")
    print("   (First run downloads the model — ~70MB for 'small')\n")

    import whisper
    model_obj = whisper.load_model(model)
    result    = model_obj.transcribe(audio_file, language="en", verbose=False)

    transcript = result["text"].strip()

    # Save output
    ts        = datetime.datetime.now().strftime("%Y%m%d_%H%M")
    out_dir   = os.path.join(os.path.dirname(__file__), "..", "transcripts")
    os.makedirs(out_dir, exist_ok=True)
    out_file  = os.path.join(out_dir, f"khadar_vali_{ts}.txt")

    with open(out_file, "w") as f:
        f.write(f"Source : {source}\n")
        f.write(f"Model  : {model}\n")
        f.write(f"Date   : {ts}\n")
        f.write("─" * 70 + "\n\n")
        # Wrap long lines for readability
        for para in transcript.split(". "):
            f.write(para.strip() + ".\n\n")

    print("─" * 60)
    print(transcript[:800] + ("..." if len(transcript) > 800 else ""))
    print("─" * 60)
    print(f"\n✅  Full transcript saved to:\n   {out_file}\n")
    print(f"   {len(transcript):,} characters · {len(transcript.split()):,} words")

if __name__ == "__main__":
    main()
