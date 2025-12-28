import cv2
import mediapipe as mp
import numpy as np
import time
import math

class HandTracker:
    def __init__(self, mode=False, maxHands=2, detectionCon=0.5, trackCon=0.5):
        self.mode = mode
        self.maxHands = maxHands
        self.detectionCon = detectionCon
        self.trackCon = trackCon

        self.mpHands = mp.solutions.hands
        self.hands = self.mpHands.Hands(
            static_image_mode=self.mode,
            max_num_hands=self.maxHands,
            min_detection_confidence=self.detectionCon,
            min_tracking_confidence=self.trackCon
        )
        self.mpDraw = mp.solutions.drawing_utils

    def findHands(self, img, draw=True):
        imgRGB = cv2.cvtColor(img, cv2.COLOR_BGR2RGB)
        self.results = self.hands.process(imgRGB)

        if self.results.multi_hand_landmarks:
            for handLms in self.results.multi_hand_landmarks:
                if draw:
                    self.mpDraw.draw_landmarks(img, handLms, self.mpHands.HAND_CONNECTIONS)
        return img

    def findPosition(self, img, handNo=0, draw=True):
        lmList = []
        if self.results.multi_hand_landmarks:
            try:
                myHand = self.results.multi_hand_landmarks[handNo]
                for id, lm in enumerate(myHand.landmark):
                    h, w, c = img.shape
                    cx, cy = int(lm.x * w), int(lm.y * h)
                    # Normalize z (depth) for 3D usage
                    cz = lm.z
                    lmList.append({'id': id, 'x': lm.x, 'y': lm.y, 'z': cz})
            except IndexError:
                pass
        return lmList

class SimulatedHands:
    """
    Simulates hand movement for environments without a webcam (like this sandbox).
    Generates a wave motion.
    """
    def __init__(self):
        self.start_time = time.time()

    def get_landmarks(self):
        t = time.time() - self.start_time
        landmarks = []

        # Base wrist position
        wrist_x = 0.5 + 0.2 * math.sin(t)
        wrist_y = 0.5 + 0.1 * math.cos(t)
        wrist_z = 0.0

        # Generate 21 landmarks loosely based on a hand structure
        # This is a very rough approximation for testing
        landmarks.append({'id': 0, 'x': wrist_x, 'y': wrist_y, 'z': wrist_z})

        # Fingers (simplified fan out)
        for i in range(1, 21):
            finger_index = (i - 1) // 4
            joint_index = (i - 1) % 4

            offset_x = (finger_index - 2) * 0.05
            offset_y = -0.1 - (joint_index * 0.05)

            # Waving motion
            wave = 0.05 * math.sin(t * 5 + finger_index) * (joint_index + 1)

            lm_x = wrist_x + offset_x + wave
            lm_y = wrist_y + offset_y
            lm_z = wrist_z

            landmarks.append({'id': i, 'x': lm_x, 'y': lm_y, 'z': lm_z})

        return [landmarks] # List of hands (one hand here)
