import http from 'k6/http';
import { check, sleep } from 'k6';

export const options = {
  vus: Number(__ENV.VUS || 1),
  duration: __ENV.DURATION || '30s',
  thresholds: {
    http_req_failed: ['rate<0.01'],
    http_req_duration: ['p(95)<500'],
  },
};

export default function () {
  const res = http.get('http://localhost:8080/health');

  check(res, {
    'status 200': (r) => r.status === 200,
    'database OK': (r) => r.body.includes('"db":"ok"'),
  });

  sleep(1);
}
