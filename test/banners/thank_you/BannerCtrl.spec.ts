import type { Mock } from 'vitest';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import type { VueWrapper } from '@vue/test-utils';
import { mount } from '@vue/test-utils';
import { CloseEvent } from '@src/tracking/events/CloseEvent';
import { CloseChoices } from '@src/domain/CloseChoices';
import BannerCtrl from '@banners/thank_you/components/BannerCtrl.vue';
import type { Tracker } from '@src/tracking/Tracker';
import { ThankYouModalShownEvent } from '@src/tracking/events/ThankYouModalShownEvent';
import { BannerSubmitEvent } from '@src/tracking/events/BannerSubmitEvent';
import { BannerStates } from '@src/components/BannerConductor/StateMachine/BannerStates';
import { TimerStub } from '@test/fixtures/TimerStub';
import { ThankYouModalHiddenEvent } from '@src/tracking/events/ThankYouModalHiddenEvent';
import thankYouContent from '@test/fixtures/ThankYouContent';
import type { ImpressionCount } from '@src/utils/ImpressionCount';

const impressionCount: ImpressionCount = {
	bannerCount: 42,
	bannerCountIncremented: undefined,
	getRemainingImpressions: undefined,
	incrementImpressionCounts: undefined,
	overallCount: undefined,
	overallCountIncremented: undefined
};

describe( 'BannerCtrl.vue', () => {
	let tracker: Tracker;
	let showCallback: Mock;
	let closeCallback: Mock;

	beforeEach( () => {
		tracker = { trackEvent: vi.fn() };
		showCallback = vi.fn();
		closeCallback = vi.fn();
		HTMLDialogElement.prototype.showModal = showCallback;
		HTMLDialogElement.prototype.close = closeCallback;
	} );

	const getWrapper = (): VueWrapper<any> => {
		return mount( BannerCtrl, {
			props: {
				bannerState: BannerStates.Pending,
				thankYouContent,
				buttonText: 'become-a-memberoni',
				useOfFundsURL: 'USE OF FUNDS',
				membershipURL: 'BECOME_A_MEMBER',
				impressionCount
			},
			global: {
				mocks: {
					$translate: ( key: string ): string => key
				},
				provide: {
					tracker: tracker,
					timer: new TimerStub()
				}
			}
		} );
	};

	it( 'emits close event', () => {
		const wrapper = getWrapper();

		wrapper.find( '.wmde-b-close-button' ).trigger( 'click' );

		expect( wrapper.emitted( 'bannerClosed' ).length ).toStrictEqual( 1 );
		expect( wrapper.emitted( 'bannerClosed' )[ 0 ][ 0 ] ).toStrictEqual( new CloseEvent( 'MainBanner', CloseChoices.Close ) );
	} );

	it( 'Shows and hides the full page modal', async () => {
		const wrapper = getWrapper();

		await wrapper.find( '.wmde-b-mini-cta button' ).trigger( 'click' );

		expect( showCallback ).toHaveBeenCalled();

		await wrapper.find( '.wmde-b-modal .wmde-b-close-button' ).trigger( 'click' );

		expect( closeCallback ).toHaveBeenCalled();
	} );

	it( 'emits modal shown events', () => {
		const wrapper = getWrapper();

		wrapper.find( '.wmde-b-mini-cta button' ).trigger( 'click' );

		expect( tracker.trackEvent ).toHaveBeenCalledOnce();
		expect( tracker.trackEvent ).toHaveBeenCalledWith( new ThankYouModalShownEvent( 42 ) );
		expect( wrapper.emitted( 'modalOpened' ).length ).toStrictEqual( 1 );
	} );

	it( 'emits modal hidden events', () => {
		const wrapper = getWrapper();

		wrapper.find( '.wmde-b-modal .wmde-b-close-button' ).trigger( 'click' );

		expect( tracker.trackEvent ).toHaveBeenCalledOnce();
		expect( tracker.trackEvent ).toHaveBeenCalledWith( new ThankYouModalHiddenEvent() );
		expect( wrapper.emitted( 'modalClosed' ).length ).toStrictEqual( 1 );
	} );

	it( 'redirects when membership button is clicked', async () => {
		let location: string|URL = '';
		window.open = ( url ) => {
			location = url;
			return this;
		};
		const wrapper = getWrapper();

		const joinButton = wrapper.find( '.wmde-b-modal a' );
		await joinButton.trigger( 'click' );

		expect( location ).toStrictEqual( 'BECOME_A_MEMBER' );
	} );

	it( 'tracks when membership button is clicked', async () => {
		window.open = () => {
			return this;
		};
		const wrapper = getWrapper();

		const joinButton = wrapper.find( '.wmde-b-modal a' );
		await joinButton.trigger( 'click' );

		expect( tracker.trackEvent ).toBeCalledTimes( 1 );
		expect( tracker.trackEvent ).toBeCalledWith( new BannerSubmitEvent( 'ThankYouBanner', 'join-button' ) );
	} );

	it( 'tracks and redirects when use of funds link is clicked', async () => {
		let location: string|URL = '';
		window.open = ( url ) => {
			location = url;
			return this;
		};
		Object.defineProperty( window, 'location', { writable: true, configurable: true, value: location } );
		const wrapper = getWrapper();

		const useOfFundsLink = wrapper.find( '.wmde-b-mini header a' );
		await useOfFundsLink.trigger( 'click' );

		expect( location ).toStrictEqual( 'USE OF FUNDS' );
		expect( tracker.trackEvent ).toBeCalledTimes( 1 );
		expect( tracker.trackEvent ).toBeCalledWith( new BannerSubmitEvent( 'ThankYouBanner', 'use-of-funds' ) );
	} );
} );
