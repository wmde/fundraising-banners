<template>
	<p>
		Thank you for visiting Wikipedia this {{ currentDayName }}, {{ currentDate }}.
		This year, Wikipedia has seen fewer visitors and fewer new readers, so your visit today means a lot.
		We don't take your attention for granted, but today we're asking you to give back.
		{{ campaignDaySentence }}
		Like public libraries, we exist to serve everyone, not profit from your attention.
		That's why we don't run ads or put knowledge behind a paywall.
		Wikipedia's here to satisfy your curiosity and give you the facts you need.
		Wikipedia is free to use, but not free to provide.
		An unprecedented rise in hardware costs is making the essential equipment
		needed to keep Wikipedia available to everyone much more expensive.
		<AnimatedText :is-visible="bannerState === BannerStates.Visible">Your donation helps our nonprofit meet those costs while keeping Wikipedia free and independent.</AnimatedText>
		Unfortunately, this year fewer readers donate.
		{{ visitorsVsDonorsSentence }}
		This is why we need you now: The average donation is {{ averageDonation }} but even €5 makes a difference.
		Thank you.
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

const { currentDayName, currentDate, campaignDaySentence, visitorsVsDonorsSentence, averageDonation } = inject<DynamicContent>( 'dynamicCampaignText' );

</script>
