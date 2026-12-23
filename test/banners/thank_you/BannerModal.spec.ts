import type { Mock } from 'vitest';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import type { VueWrapper } from '@vue/test-utils';
import { mount } from '@vue/test-utils';
import BannerModal from '@banners/thank_you/components/BannerModal.vue';
import thankYouContent from '@test/fixtures/ThankYouContent';

describe( 'BannerModal.vue', () => {
	let showCallback: Mock;
	let closeCallback: Mock;

	beforeEach( () => {
		showCallback = vi.fn();
		closeCallback = vi.fn();
		HTMLDialogElement.prototype.showModal = showCallback;
		HTMLDialogElement.prototype.close = closeCallback;
	} );

	const getWrapper = (): VueWrapper<any> => {
		return mount( BannerModal, {
			props: {
				visible: false,
				thankYouContent,
				membershipUrl: 'MEMBERSHIP_URL',
				buttonText: 'become-a-memberoni'
			}
		} );
	};

	it( 'Shows and hides', async () => {
		const wrapper = getWrapper();

		await wrapper.setProps( { visible: true } );

		expect( showCallback ).toHaveBeenCalled();

		await wrapper.setProps( { visible: false } );

		expect( closeCallback ).toHaveBeenCalled();
	} );

	it( 'Focuses when shown', async () => {
		const wrapper = getWrapper();

		const focusable = wrapper.find<HTMLElement>( '.wmde-b-modal' );
		focusable.element.focus = vi.fn();

		await wrapper.setProps( { visible: true } );

		expect( focusable.element.focus ).toHaveBeenCalled();
	} );

	it( 'Emits events', async () => {
		const wrapper = getWrapper();

		await wrapper.find( '.wmde-b-close-button' ).trigger( 'click' );
		await wrapper.find( '.wmde-b-button' ).trigger( 'click' );

		expect( wrapper.emitted( 'close' ).length ).toStrictEqual( 1 );
		expect( wrapper.emitted( 'submit' ).length ).toStrictEqual( 1 );
	} );
} );
