const { spawn } = require('child_process');

const calculateCharge = (startTime, endTime) => {
    return new Promise((resolve, reject) => {
        const pyProcess = spawn('python3', ['./backend-python/analytics.py', JSON.stringify({ start_time: startTime, end_time: endTime })]);

        pyProcess.stdout.on('data', (data) => {
            resolve(data.toString());
        });

        pyProcess.stderr.on('data', (err) => {
            reject(err.toString());
        });
    });
};

// Example usage
calculateCharge('2026-03-08T10:00:00', '2026-03-08T14:30:00').then(console.log);