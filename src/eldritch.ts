import { mount } from 'svelte';
import './app.css';
import Eldritch from './Eldritch.svelte';

const app = mount(Eldritch, {
  target: document.getElementById('app')!
});

export default app;
