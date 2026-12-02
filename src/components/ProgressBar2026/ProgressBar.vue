<template>
	<div class="wmde-b-progress" :class="{ 'wmde-b-progress--visible' : isVisible }" :style="{ '--progress-percentage': progressPercentage + '%' }" :data-is-late-campaign="isLateCampaign ? true : null">
		<div class="wmde-b-progress__text wmde-c-repel" v-if="$slots['left-text'] || $slots['right-text']" aria-hidden="true">
			<span>
				<slot name="left-text"/>
			</span>
			<span>
				<slot name="right-text"/>
			</span>
		</div>

		<div class="wmde-b-progress__bar" aria-hidden="true">
			<div class="wmde-b-progress__track">
				<span v-if="!isLateCampaign">
					<slot name="target-text"/>
				</span>
			</div>
			<div class="wmde-b-progress__fill">
				<div class="wmde-c-repel" v-if="isLateCampaign" data-nowrap>
					<span>
						<slot name="fill-text"/>
					</span>
					<span>
						<slot name="target-text"/>
					</span>
				</div>
				<span v-else>
					<slot name="fill-text"/>
				</span>
			</div>
		</div>

		<p class="visually-hidden" v-if="$slots['screen-reader-text']">
			<slot name="screen-reader-text"/>
		</p>
	</div>
</template>

<script setup lang="ts">

interface Props {
	isVisible: boolean;
	isLateCampaign?: boolean;
	progressPercentage: number;
}

defineProps<Props>();
</script>
