<template>
	<p>
		{{ campaignDaySentence }} Wikipedia wird durch Spenden von durchschnittlich {{ averageDonation }} finanziert, aber 99&nbsp;% der
		Lesenden spenden nicht. <strong>Wenn alle, die das jetzt lesen, einen kleinen Beitrag leisten, wäre unser
			Spendenziel bereits heute erreicht.</strong> Schon der Preis einer Tasse Kaffee würde genügen.
		Dieses Jahr spenden jedoch weniger Menschen als sonst, dabei steigen auch unsere Kosten.
		Die meisten Menschen spenden, weil sie Wikipedia nützlich finden und einen kostenfreien Zugang zu Wissen für alle unbedingt erhalten möchten.
		<AnimatedText :is-visible="bannerState === BannerStates.Visible">{{ visitorsVsDonorsSentence }}</AnimatedText> Wenn Wikipedia eine kommerzielle Seite sein
		würde, wäre das ein riesiger Verlust für die Welt. Sicher könnten wir mit
		Werbung eine Menge Geld verdienen. Aber dann wäre Wikipedia komplett anders. Wir könnten ihr nicht
		vertrauen. Es ist leicht, diese Nachricht zu ignorieren und die meisten werden das wohl tun. Wenn Sie
		Wikipedia nützlich finden, nehmen Sie sich an diesem {{ currentDayName }} bitte eine Minute Zeit und geben
		Wikipedia mit Ihrer Spende etwas zurück. <em>Vielen Dank!</em>
	</p>
</template>

<script setup lang="ts">
import { inject } from 'vue';
import type { DynamicContent } from '@src/utils/DynamicContent/DynamicContent';
import AnimatedText from '@src/components/AnimatedText2026/AnimatedText.vue';
import { BannerStates } from '@src/components/BannerConductor/StateMachine/BannerStates';

interface Props {
	bannerState: BannerStates;
}

defineProps<Props>();

const {
	currentDayName,
	averageDonation,
	campaignDaySentence,
	visitorsVsDonorsSentence
} = inject<DynamicContent>( 'dynamicCampaignText' );

</script>
