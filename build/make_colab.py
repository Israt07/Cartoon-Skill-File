import json

with open(r"C:\Users\israt\Desktop\VoiceStudio\app.py", "r", encoding="utf-8") as f:
    app_code = f.read()

app_code = app_code.replace('VOICES_DIR = "voices"', 'VOICES_DIR = "/content/drive/MyDrive/VoiceStudio/voices"')
app_code = app_code.replace("demo.launch()", "demo.launch(share=True)")

nb = {
    "nbformat": 4,
    "nbformat_minor": 0,
    "metadata": {
        "colab": {"provenance": [], "gpuType": "T4"},
        "kernelspec": {"name": "python3", "display_name": "Python 3"},
        "accelerator": "GPU",
    },
    "cells": [
        {
            "cell_type": "markdown",
            "metadata": {},
            "source": [
                "# Voice Studio (Free Google Colab T4 GPU)\n",
                "1. Make sure GPU is enabled: **Runtime -> Change runtime type -> T4 GPU** (free).\n",
                "2. Click **Runtime -> Run all** (or run the 3 cells below in order).\n",
                "3. Open the `https://....gradio.live` link printed at the bottom of Cell 3.",
            ],
        },
        {
            "cell_type": "code",
            "execution_count": None,
            "metadata": {},
            "outputs": [],
            "source": [
                "# Cell 1: Check free T4 GPU & mount Google Drive (so saved voices stay safe)\n",
                "!nvidia-smi\n",
                "from google.colab import drive\n",
                'drive.mount("/content/drive")\n',
                "import os\n",
                'os.makedirs("/content/drive/MyDrive/VoiceStudio/voices", exist_ok=True)\n',
                'print("Google Drive voices folder ready!")',
            ],
        },
        {
            "cell_type": "code",
            "execution_count": None,
            "metadata": {},
            "outputs": [],
            "source": [
                "# Cell 2: Install OmniVoice & Gradio (PyTorch + ffmpeg are already in Colab)\n",
                "!pip install -q omnivoice gradio soundfile",
            ],
        },
        {
            "cell_type": "code",
            "execution_count": None,
            "metadata": {},
            "outputs": [],
            "source": [
                "# Cell 3: Write & launch Voice Studio (open the gradio.live link printed below)\n",
                "app_source = " + repr(app_code) + "\n",
                'with open("app.py", "w", encoding="utf-8") as f:\n',
                "    f.write(app_source)\n",
                "!python app.py",
            ],
        },
    ],
}

out_path = r"C:\Users\israt\Desktop\VoiceStudio\VoiceStudio_Colab.ipynb"
with open(out_path, "w", encoding="utf-8") as f:
    json.dump(nb, f, ensure_ascii=False, indent=2)

print("Created", out_path)
