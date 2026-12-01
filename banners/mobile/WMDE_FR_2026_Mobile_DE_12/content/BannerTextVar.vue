<template>
	<div class="wmde-b-prose wmde-c-flow">
		<p>
			<strong>Hi,</strong>
		</p>
		<p>
			vielleicht kommen wir gerade ungelegen, aber dennoch: Klicken Sie jetzt bitte nicht weg!
			Am heutigen {{ currentDayName }}, um {{ liveDateAndTime.currentTime }} bitten wir Sie,
			die Unabhängigkeit von Wikipedia zu unterstützen.
			{{ campaignDaySentence }}
			Die meisten spenden, weil sie Wikipedia nützlich finden.
			Dieses Jahr spenden jedoch weniger Menschen als sonst, dabei steigen auch unsere Kosten.
			<AnimatedText :is-visible="playLiveText">{{ visitorsVsDonorsSentence }}</AnimatedText>
			Die durchschnittliche Spende beträgt {{ averageDonation }}, doch bereits 10&nbsp;€ helfen uns weiter.
			Hat Wikipedia Ihnen in diesem Jahr Wissen im Wert einer Tasse Kaffee geschenkt?
			Dann entscheiden Sie sich, eine der seltenen Ausnahmen zu sein, und geben Sie etwas zurück.
			<strong> Vielen Dank!</strong>
		</p>
		<ProgressBar :is-visible="playLiveText" :daily-amounts="dailyAmounts"/>
	</div>
</template>

<script setup lang="ts">
import type { DynamicContent } from '@src/utils/DynamicContent/DynamicContent';
import { inject, onMounted, onUnmounted, watch } from 'vue';
import { useLiveDateAndTime } from '@src/components/composables/useLiveDateAndTime';
import AnimatedText from '@src/components/AnimatedText2026/AnimatedText.vue';
import ProgressBar from '../components/DoubleProgressBar.vue';
import { DailyAmounts } from '@src/utils/DynamicContent/DailyAmounts2025';

interface Props {
	playLiveText: boolean;
	dailyAmounts: DailyAmounts;
}

const props = defineProps<Props>();

const {
	currentDayName,
	getCurrentDateAndTime,
	averageDonation,
	campaignDaySentence,
	visitorsVsDonorsSentence
}: DynamicContent = inject( 'dynamicCampaignText' );
const { liveDateAndTime, startTimer, stopTimer } = useLiveDateAndTime( getCurrentDateAndTime );

watch( () => props.playLiveText, ( shouldPlay: boolean ) => {
	if ( !shouldPlay ) {
		stopTimer();
	}
} );

onMounted( startTimer );
onUnmounted( stopTimer );

</script>
