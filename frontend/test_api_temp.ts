import api from './services/api';

async function testScheduleAPI() {
  try {
    const res = await api.get('/schedules/my-schedule');
    console.log('API Status: SUCCESS');
    console.log('Data:', JSON.stringify(res.data));
  } catch (err: any) {
    console.log('API Status: FAILED');
    console.log('Error:', err.message);
  }
}

testScheduleAPI();
