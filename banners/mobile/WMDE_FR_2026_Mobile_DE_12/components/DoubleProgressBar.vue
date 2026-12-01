<template>
	<div class="wmde-b-double-progress wmde-c-flow">
		<ProgressBar
			:progress-percentage="progressBarContent.percentageTowardsTarget"
			:is-visible="isVisible"
			:is-late-campaign="true"
			class="wmde-c-flow"
		>
			<template #right-text>
				{{ progressBarContent.donationTargetAmount }}
			</template>
			<template #fill-text>
				<HandIcon class="wmde-u-content-hider"/>
			</template>
			<template #target-text>
				<span class="wmde-u-content-hider">
					{{ progressBarContent.amountNeeded }}
				</span>
				<span class="wmde-u-content-hider-large">
					{{ progressBarContent.amountNeeded.replace( 'Noch', 'Es' ) }}
				</span>
			</template>
			<template #screen-reader-text>
				{{
					$translate(
						'progress-bar-screen-reader-text',
						{ current: progressBarContent.amountDonated, target: progressBarContent.donationTargetAmount }
					)
				}}
			</template>
		</ProgressBar>

		<ProgressBar
			:progress-percentage="progressBarContent.percentageThroughCampaign"
			:is-visible="isVisible"
			:is-late-campaign="true"
			class="wmde-c-flow"
		>
			<template #fill-text>
				<TimerIcon class="wmde-u-content-hider"/>
			</template>
			<template #target-text>
				{{ daysLeftSentence }}
			</template>
			<template #screen-reader-text>
				{{
					$translate(
						'progress-bar-screen-reader-text',
						{ current: progressBarContent.amountDonated, target: progressBarContent.donationTargetAmount }
					)
				}}
			</template>
		</ProgressBar>
	</div>
</template>

<script setup lang="ts">
import ProgressBar from '@src/components/ProgressBar2026/ProgressBar.vue';
import { inject } from 'vue';
import type { DynamicContent } from '@src/utils/DynamicContent/DynamicContent';
import HandIcon from '@src/components/ProgressBar/Icons/HandIcon.vue';
import TimerIcon from '@src/components/ProgressBar/Icons/TimerIcon.vue';

interface Props {
	isVisible: boolean;
}

defineProps<Props>();

const { progressBarContent, daysLeftSentence } = inject<DynamicContent>( 'dynamicCampaignText' );

</script>
