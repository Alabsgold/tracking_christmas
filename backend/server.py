import asyncio
from aiohttp import web
import socketio
import cv2
import sys
import json
from tracking_service import HandTracker, SimulatedHands

# Create a Socket.IO server
sio = socketio.AsyncServer(async_mode='aiohttp', cors_allowed_origins='*')
app = web.Application()
sio.attach(app)

# Global variables
use_simulator = False
if "--simulate" in sys.argv:
    use_simulator = True
    print("Using Simulated Hand Data")

tracker = None
sim_hands = None

if not use_simulator:
    try:
        tracker = HandTracker()
        cap = cv2.VideoCapture(0)
    except Exception as e:
        print(f"Error initializing camera: {e}")
        print("Falling back to simulator.")
        use_simulator = True

if use_simulator:
    sim_hands = SimulatedHands()

async def emit_hand_data():
    while True:
        data = []
        if use_simulator:
            hands_data = sim_hands.get_landmarks()
            # Format to match what tracker would output if we processed multiple hands
            # Here simulated returns a list of hands, each hand is a list of landmarks
            data = hands_data
        else:
            success, img = cap.read()
            if success:
                img = tracker.findHands(img, draw=False)
                # Currently only gets the first hand for simplicity, but can be expanded
                lmList = tracker.findPosition(img)
                if lmList:
                    data = [lmList]
            else:
                pass # Camera read failed

        if data:
            await sio.emit('hand_data', {'hands': data})

        await asyncio.sleep(0.033) # ~30 FPS

@sio.event
async def connect(sid, environ):
    print(f"Client connected: {sid}")

@sio.event
async def disconnect(sid):
    print(f"Client disconnected: {sid}")

async def start_background_tasks(app):
    app['emit_task'] = asyncio.create_task(emit_hand_data())

async def cleanup_background_tasks(app):
    app['emit_task'].cancel()
    await app['emit_task']

if __name__ == '__main__':
    app.on_startup.append(start_background_tasks)
    app.on_cleanup.append(cleanup_background_tasks)
    web.run_app(app, port=5000)
