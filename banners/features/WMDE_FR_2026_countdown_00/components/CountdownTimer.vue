<template>
	<div class="wmde-b-pill"><ClockIcon/>&nbsp;Noch {{ timeLeft }}</div>
</template>

<script setup lang="ts">
import ClockIcon from './ClockIcon.vue';
import { CountdownCalculator } from '../CountdownCalculator';
import { inject, onMounted, ref } from 'vue';
import type { Timer } from '@src/utils/Timer';

interface Props {
	countdownCalculator: CountdownCalculator;
}

const props = defineProps<Props>();

const timer = inject<Timer>( 'timer' );
const timeLeft = ref<string>( props.countdownCalculator.getSecondsUntilEnd() );

onMounted( () => {
	timer.setInterval( () => {
		timeLeft.value = props.countdownCalculator.getSecondsUntilEnd();
	}, 1000 );
} );

</script>
