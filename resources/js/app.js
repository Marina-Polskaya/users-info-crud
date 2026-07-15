import moment from 'moment/moment.js';
import { Route } from './Route.js';

window.moment = moment;

const router = new Route();

window.addEventListener('DOMContentLoaded', () => {
    router.dispatch();
});
