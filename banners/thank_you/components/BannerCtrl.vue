<template>
	<div class="wmde-banner-wrapper" :class="contentState">
		<MiniBanner
			:thank-you-content="thankYouContent"
			:use-of-funds-url="useOfFundsURL"
			@close="close"
			@readMore="showModal"
			@use-of-funds="useOfFunds"
		/>

		<BannerModal
			:visible="contentState === ContentStates.Full"
			:thank-you-content="thankYouContent"
			:button-text="buttonText"
			:membership-url="membershipURL"
			@close="hideModal"
			@submit="becomeAMember"
		/>
	</div>
</template>

<script setup lang="ts">

import { inject, ref } from 'vue';
import type { Tracker } from '@src/tracking/Tracker';
import { CloseEvent } from '@src/tracking/events/CloseEvent';
import { CloseChoices } from '@src/domain/CloseChoices';
import { ThankYouModalShownEvent } from '@src/tracking/events/ThankYouModalShownEvent';
import { BannerSubmitEvent } from '@src/tracking/events/BannerSubmitEvent';
import MiniBanner from '../components/MiniBanner.vue';
import BannerModal from './BannerModal.vue';
import { ThankYouModalHiddenEvent } from '@src/tracking/events/ThankYouModalHiddenEvent';
import type { ThankYouContent } from '@src/domain/EditableContent/ThankYouContent';
import type { ImpressionCount } from '@src/utils/ImpressionCount';

enum ContentStates {
	Mini = 'wmde-banner-wrapper--mini',
	Full = 'wmde-banner-wrapper--full-page'
}

interface Props {
	thankYouContent: ThankYouContent;
	buttonText: string;
	useOfFundsURL: string;
	membershipURL: string;
	impressionCount: ImpressionCount;
}

const props = defineProps<Props>();
const emit = defineEmits( [ 'bannerClosed', 'modalOpened', 'modalClosed' ] );

const tracker = inject<Tracker>( 'tracker' );
const contentState = ref<ContentStates>( ContentStates.Mini );

const close = (): void => {
	emit( 'bannerClosed', new CloseEvent( 'MainBanner', CloseChoices.Close ) );
};

const showModal = (): void => {
	tracker.trackEvent( new ThankYouModalShownEvent( props.impressionCount.bannerCount ) );
	emit( 'modalOpened' );
	contentState.value = ContentStates.Full;
};

const hideModal = (): void => {
	tracker.trackEvent( new ThankYouModalHiddenEvent() );
	emit( 'modalClosed' );
	contentState.value = ContentStates.Mini;
};

const submit = ( url: string, userChoice: string ): void => {
	tracker.trackEvent( new BannerSubmitEvent( 'ThankYouBanner', userChoice ) );
	window.open( url, '_blank' );
};

const becomeAMember = (): void => {
	submit( props.membershipURL, 'join-button' );
};

const useOfFunds = (): void => {
	submit( props.useOfFundsURL, 'use-of-funds' );
};

</script>
