from datetime import datetime
import sys
import json

# Example: calculate parking charges
def calculate_charge(start_time, end_time):
    hours = (end_time - start_time).total_seconds() / 3600
    rate_per_hour = 50  # Rs. per hour
    return round(hours * rate_per_hour, 2)

if __name__ == "__main__":
    # Receive input from Node.js
    input_data = json.loads(sys.argv[1])
    start_time = datetime.fromisoformat(input_data['start_time'])
    end_time = datetime.fromisoformat(input_data['end_time'])

    charge = calculate_charge(start_time, end_time)
    print(charge)