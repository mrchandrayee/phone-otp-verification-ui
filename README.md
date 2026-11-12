# Phone OTP Verification UI

[![Live Demo](https://img.shields.io/badge/Live%20Demo-GitHub%20Pages-blue?style=for-the-badge&logo=github)](https://mrchandrayee.github.io/phone-otp-verification-ui/)
[![HTML](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)](https://developer.mozilla.org/en-US/docs/Web/HTML) [![CSS](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)](https://developer.mozilla.org/en-US/docs/Web/CSS) [![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)](https://developer.mozilla.org/en-US/docs/Web/JavaScript)
[![License: MIT](https://img.shields.io/badge/License-MIT-green?style=for-the-badge)](./LICENSE)

A runnable reconstruction of the uploaded 5.2-second screen recording.

## What the video shows
A dark, minimal six-digit phone verification screen. The heading reads “Check your phone” and the instruction says “Enter the 6-digit code we sent to +1 415 ••• •0142”. Six separate code inputs appear with a thin progress line, a status message, and a resend countdown. The recording also shows a red error state, an SMS notification, and a final green success state with “You're verified” and a Continue button.

The code preview cards at the bottom are labeled `index.html`, `style.css`, and `script.js`. Their tiny text is not fully readable, so the implementation below reconstructs the visible behavior rather than claiming a verbatim extraction.

## Features
- Six one-character OTP inputs.
- Auto-advance to the next field.
- Backspace and arrow-key navigation.
- Paste a full six-digit code.
- Progress indicator while entering digits.
- Incorrect-code error state.
- Resend countdown and reset.
- Success screen with green confirmation animation.
- Responsive layout and accessible labels.

## Demo code

Use **284619** to reach the verified success screen. Any other six digits show the invalid-code state.

This is a front-end demo only. The code is hardcoded for demonstration; it does not send SMS or authenticate a real phone number. Production OTP verification must be performed by a secure backend and an SMS/identity provider.

## Run

No dependencies required:

```bash
python -m http.server 8000
```

Open http://localhost:8000

## Structure

```text
phone-otp-verification-ui/
├── index.html
├── style.css
├── script.js
└── README.md
```
