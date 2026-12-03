import { createVueApp } from '@src/createVueApp';

import './styles/styles.css';
import './styles/use-of-funds.scss';

import BannerConductor from '@src/components/BannerConductor/BannerConductor.vue';
import Banner from './components/BannerCtrl.vue';
import { UrlRuntimeEnvironment } from '@src/utils/RuntimeEnvironment';
import { WindowResizeHandler } from '@src/utils/ResizeHandler';
import PageWPDE from '@src/page/PageWPDE';
import TranslationPlugin from '@src/TranslationPlugin';
import { TrackerWPDE } from '@src/tracking/TrackerWPDE';
import eventMap from './event_map';
import { Translator } from '@src/Translator';
import DynamicTextPlugin from '@src/DynamicTextPlugin';
import { LocalImpressionCount } from '@src/utils/LocalImpressionCount';
import { createFormItems } from './form_items_var';
import { createFormActions } from '@src/createFormActions';
import messages from './messages';
import { LocaleFactoryWpDe } from '@src/utils/LocaleFactory/LocaleFactoryWpDe';
import { WindowTimer } from '@src/utils/Timer';
import DailyAmounts2025 from '@src/utils/DynamicContent/DailyAmounts2025';
import { dailyDonors2025 } from '@src/utils/DynamicContent/DailyDonors2025';

const date = new Date();
const localeFactory = new LocaleFactoryWpDe();
const translator = new Translator( messages );
const formatters = localeFactory.getFormatters();

// Tracking placeholders will be replaced by webpack string-replace-loader
// using the campaign configuration ( campaign_info.toml ) for the correct values
const tracking = {
	campaign: '!insert-campaign-here!',
	keyword: '!insert-keyword-here!'
};

// This is channel specific and must be changed for wp.org banners
const page = new PageWPDE( tracking );
const runtimeEnvironment = new UrlRuntimeEnvironment( window.location );
const impressionCount = new LocalImpressionCount( page.getTracking().keyword, runtimeEnvironment );
const tracker = new TrackerWPDE( 'FundraisingTracker', page.getTracking().keyword, eventMap, runtimeEnvironment );

const app = createVueApp( BannerConductor, {
	page,
	bannerConfig: {
		delay: runtimeEnvironment.getBannerDelay( 0 ),
		transitionDuration: 1000
	},
	bannerCategory: 'fundraising',
	bannerProps: {
		useOfFundsContent: localeFactory.getUseOfFundsLoader().getContent(),
		dailyAmounts: new DailyAmounts2025( date, page.getCampaignParameters(), formatters ),
	},
	resizeHandler: new WindowResizeHandler(),
	banner: Banner,
	impressionCount
} );

app.use( TranslationPlugin, translator );
app.use( DynamicTextPlugin, {
	campaignParameters: page.getCampaignParameters(),
	date,
	formatters,
	impressionCount,
	translator,
	lastYearDonors: dailyDonors2025,
} );

const currencyFormatter = localeFactory.getCurrencyFormatter();
app.provide( 'currencyFormatter', currencyFormatter );
app.provide( 'formItems', createFormItems( translator, currencyFormatter.euroAmount.bind( currencyFormatter ) ) );
app.provide( 'formActions', createFormActions( page.getTracking(), impressionCount ) );
app.provide( 'tracker', tracker );
app.provide( 'timer', new WindowTimer() );

app.mount( page.getBannerContainer() );
