import { mount } from 'svelte';
import './app.css';
import Poe from './Poe.svelte';

const app = mount(Poe, {
  target: document.getElementById('app')!
});

export default app;
