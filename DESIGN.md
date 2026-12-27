# Design direction

Reading this as: a personal portfolio for recruiters, clients, and developers, in a poster-like language built from the KASA letters.

Dials: ENERGY 3 / RHYTHM 3 / MOTION 3.

| Decision | Reason |
|---|---|
| Giant cropped K, A, and S shapes behind the content | The abstract background is the wordmark itself, so it can't belong to anyone else. It is the one repeated motif. |
| Moving orange gradient, only inside those shapes, the contact section, and button hovers | Orange is the brand color. Movement marks the place to look first; body text never sits on it in a color below 4.5:1. |
| Warm dark and peach neutrals | Pure grays made the orange look pasted on. |
| Archivo, wide for names and normal for reading | The change in letter width is KASA's voice, and the wordmark animates between the two. |
| Playfair Display Italic for the personal lines | It is the handwriting next to the poster type. Used for what Satria says, never for labels or data. |
| Slanted buttons | Same slope as the legs of the A. |
| Portrait on the right, cropped by the screen edge | The photo is a selfie, so the arm leaves through the edge of the page instead of ending in the air. |
| Monitor and phone in 3D, then the zoom | The main moment. The device turns to face the reader before the camera moves into its screen. It is built from CSS boxes and not a downloaded model, so the real screenshot stays sharp and there is nothing extra to load. Everything around it moves less. |
| Pixel cat on the A | It fills the space above the photo and rewards a second look. It climbs once, sleeps, and only moves again when someone wakes it. It moves in whole pixels, frame by frame, so it reads as a game character and not as an icon. A click wakes it, another click makes it hiss and scratch, and it can be picked up by the scruff. Sound only follows a click or a drag. |
| More projects | Six 16:9 slides, closed at first so Kasatune and QRSAR stay the lead. The slider moves by itself, stops on hover, focus, or pause, and always has arrows. |
| Beat maker | A reason to stay, and it belongs here: the four letters are the instruments, and Kasatune is a music project. Silent until someone presses a button. |
| Logos in About, without boxes | The languages and frameworks Satria works with, by name and kind. No skill bars or percentages, which nobody can check. |
| Tools shown with where they are used | Each name points at something the visitor can see on this site. |
| The cat asleep on the footer letters | The page ends where the story began. It is a still picture, so it needs no pause button. |

Limits: one orange focal point per screen, no blur or glass, no card grids, no invented numbers or quotes. Looping motion has a pause button and is off with `prefers-reduced-motion`.
