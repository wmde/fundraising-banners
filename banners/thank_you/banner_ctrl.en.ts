import { createVueApp } from '@src/createVueApp';

import './styles/main.css';

import PageWPORG from '@src/page/PageWPORG';
import { SkinFactory } from '@src/page/skin/SkinFactory';
import { WindowSizeIssueChecker } from '@src/utils/SizeIssueChecker/WindowSizeIssueChecker';
import { WindowMediaWiki } from '@src/page/MediaWiki/WindowMediaWiki';
import { UrlRuntimeEnvironment } from '@src/utils/RuntimeEnvironment';
import { LocalImpressionCount } from '@src/utils/LocalImpressionCount';
import { LegacyTrackerWPORG } from '@src/tracking/LegacyTrackerWPORG';
import BannerConductor from '@src/components/BannerConductor/BannerConductor.vue';
import { WindowResizeHandler } from '@src/utils/ResizeHandler';
import Banner from './components/BannerCtrl.vue';
import eventMappings from './event_map';
import { createTrackedURL, MEMBERSHIP_FORM_URL, USE_OF_FUNDS_URL } from './createTrackedURL';
import { Locales } from '@src/domain/Locales';
import { WindowTimer } from '@src/utils/Timer';
import { ThankYouContentFactoryEn } from '@src/utils/ThankYou/Factories/ThankYouContentFactoryEn';
import { Translator } from '@src/Translator';
import messages from './messages.en';
import TranslationPlugin from '@src/TranslationPlugin';

const mediaWiki = new WindowMediaWiki();
const page = new PageWPORG( mediaWiki, ( new SkinFactory( mediaWiki ) ).getSkin(), new WindowSizeIssueChecker( 0 ) );
const runtimeEnvironment = new UrlRuntimeEnvironment( window.location );
const impressionCount = new LocalImpressionCount( page.getTracking().keyword, runtimeEnvironment );
const tracker = new LegacyTrackerWPORG( mediaWiki, page.getTracking().keyword, eventMappings, runtimeEnvironment );
const thankYouContent = ( new ThankYouContentFactoryEn() ).getThankYouContentLoader().getContent();

const app = createVueApp( BannerConductor, {
	page,
	bannerConfig: {
		delay: 0,
		transitionDuration: 0
	},
	bannerCategory: 'fundraisingThankyou',
	bannerProps: {
		thankYouContent,
		buttonText: thankYouContent[ 'main-message-button-ctrl' ],
		useOfFundsURL: createTrackedURL( USE_OF_FUNDS_URL, page.getTracking(), impressionCount, { locale: Locales.EN } ),
		membershipURL: createTrackedURL( MEMBERSHIP_FORM_URL, page.getTracking(), impressionCount, {
			locale: Locales.EN,
			type: 'sustaining',
			mf: '1'
		} ),
		impressionCount
	},
	resizeHandler: new WindowResizeHandler(),
	banner: Banner,
	impressionCount
} );

app.use( TranslationPlugin, new Translator( messages ) );
app.provide( 'tracker', tracker );
app.provide( 'timer', new WindowTimer() );

app.mount( page.getBannerContainer() );
