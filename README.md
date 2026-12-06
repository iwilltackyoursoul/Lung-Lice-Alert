# Lung Lice Alert — Version 1.0

A progressive web app for Linda’s Lung Lice Removal Services, designed for installation from Safari on iPhone.

## Publish with GitHub Pages (no coding tools required)

1. Open your `lung-lice-alert` repository on GitHub.
2. Choose **Add file → Upload files**.
3. Upload everything inside this folder, including `index.html`, `styles.css`, `app.js`, `manifest.webmanifest`, `sw.js`, and the `assets` folder.
4. Commit the upload to the `main` branch.
5. Open **Settings → Pages**.
6. Under **Build and deployment**, choose **Deploy from a branch**.
7. Choose branch `main`, folder `/ (root)`, then **Save**.
8. Wait a minute or two. GitHub will show your published website URL in the Pages section.

## Install on iPhone

1. Open the published URL in Safari (not an in-app browser).
2. Tap the Share button.
3. Choose **Add to Home Screen**.
4. If shown, enable **Open as Web App**, then tap Add.
5. Launch Lung Lice Alert from the Home Screen.

## Features

- Pink-gradient home screen and supplied logo.
- Camera preview with front/back camera switching.
- 15-second countdown and animated scan line.
- Randomized positive/negative entertainment result.
- Secret siren hotspot opens developer probability settings (0–100%).
- Schedule Treatment always opens Linda's in-app treatment destination.
- Offline app shell through a service worker.

## Notes

- Camera access requires HTTPS and user permission. GitHub Pages provides HTTPS.
- The camera feed is displayed locally. This app does not capture, save, upload, or analyze video.
- Positive/negative outcomes are randomized and are not medical assessments.
- Appointment inquiries are noted locally on the device; users must contact Linda’s office to confirm availability.
- The project stores the probability setting in browser local storage on the device.


## Update behavior (v1.2)
The service worker now checks the network first for HTML, CSS, JavaScript, and the web manifest, while keeping images cached for speed. It activates new versions immediately and claims open tabs. This should remove the need to manually clear Safari website data after each published update. A refresh may still be needed after GitHub Pages finishes deploying.


Version 1.4: fixed the app to the device viewport and disabled page/screen scrolling, with responsive sizing for shorter screens.
