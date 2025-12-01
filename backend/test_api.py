import requests
import json

BASE_URL = "http://127.0.0.1:8000/api"

def test_api():
    # 1. Signup
    print("Testing Signup...")
    signup_data = {
        "email": "test@example.com",
        "password": "password123",
        "full_name": "Test User"
    }
    response = requests.post(f"{BASE_URL}/signup/", data=signup_data)
    if response.status_code == 201:
        print("Signup Successful")
    elif response.status_code == 400 and "email" in response.json() and "already exists" in str(response.json()):
        print("User already exists, proceeding to login")
    else:
        print(f"Signup Failed: {response.text}")
        return

    # 2. Login
    print("\nTesting Login...")
    login_data = {
        "email": "test@example.com",
        "password": "password123"
    }
    response = requests.post(f"{BASE_URL}/login/", data=login_data)
    if response.status_code == 200:
        print("Login Successful")
        token = response.json()['token']
        headers = {"Authorization": f"Token {token}"}
    else:
        print(f"Login Failed: {response.text}")
        return

    # 3. Create Habit
    print("\nTesting Create Habit...")
    habit_data = {
        "name": "Morning Jog",
        "description": "Run for 30 mins",
        "category": "health",
        "frequency": "daily"
    }
    response = requests.post(f"{BASE_URL}/habits/", data=habit_data, headers=headers)
    if response.status_code == 201:
        print("Habit Created Successfully")
    else:
        print(f"Habit Creation Failed: {response.text}")

    # 4. Create Mood Entry
    print("\nTesting Create Mood Entry...")
    mood_data = {
        "mood": "good",
        "energy_level": 4,
        "notes": "Feeling great!"
    }
    response = requests.post(f"{BASE_URL}/moods/", data=mood_data, headers=headers)
    if response.status_code == 201:
        print("Mood Entry Created Successfully")
    else:
        print(f"Mood Entry Creation Failed: {response.text}")

    # 5. Create Productivity Entry
    print("\nTesting Create Productivity Entry...")
    prod_data = {
        "score": 3,
        "focus_hours": 5.5,
        "tasks_completed": 4,
        "notes": "Productive day"
    }
    response = requests.post(f"{BASE_URL}/productivity/", data=prod_data, headers=headers)
    if response.status_code == 201:
        print("Productivity Entry Created Successfully")
    else:
        print(f"Productivity Entry Creation Failed: {response.text}")

    # 6. Get Analytics
    print("\nTesting Analytics...")
    response = requests.get(f"{BASE_URL}/analytics/", headers=headers)
    if response.status_code == 200:
        print("Analytics Fetched Successfully")
        print(json.dumps(response.json(), indent=2))
    else:
        print(f"Analytics Fetch Failed: {response.text}")

if __name__ == "__main__":
    try:
        test_api()
    except Exception as e:
        print(f"An error occurred: {e}")
