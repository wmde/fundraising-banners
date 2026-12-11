import DynamicCampaignTextDe from '@src/utils/DynamicContent/messages/DynamicCampaignText.de';
import CloseButtonTextDe from '@src/components/ButtonClose/messages/ButtonClose.de';
import type { TranslationMessages } from '@src/Translator';
import UpgradeToYearlyDe from '@src/components/DonationForm/Forms/messages/UpgradeToYearly.de';
import FooterDe from '@src/components/Footer/messages/Footer.de';
import MainDonationFormDe from '@src/components/DonationForm/Forms/messages/MainDonationForm.de';
import FallbackBanner from '@src/components/FallbackBanner/messages/FallbackBanner.de';
import SoftCloseDe from '@src/components/SoftClose/messages/SoftClose.de';
import ContentCopier from '@src/components/ContentCopier/messages/ContentCopier.de';
import BannerConductor from '@src/components/BannerConductor/messages/BannerConductor.de';
import ProgressBar from '@src/components/ProgressBar2026/messages/ProgressBar.de';
import DoubleProgressBar from '@src/components/ProgressBar/messages/DoubleProgressBar.de';

const messages: TranslationMessages = {
	...DynamicCampaignTextDe,
	...CloseButtonTextDe,
	...UpgradeToYearlyDe,
	...FooterDe,
	...MainDonationFormDe,
	...FallbackBanner,
	...SoftCloseDe,
	...ContentCopier,
	...BannerConductor,
	...ProgressBar,
	...DoubleProgressBar,

	'already-donated-link': 'Habe schon gespendet',
	'soft-close-prompt': 'Dürfen wir später nochmal fragen?',
	'upgrade-to-yearly-copy': `<p>Jedes Jahr sind wir auf Menschen wie Sie angewiesen. Jährliche Spenden helfen uns besonders und ermöglichen langfristige Weiterentwicklungen.</p>
		<p>Sie gehen kein Risiko ein: Jederzeit formlos zu sofort kündbar.</p>`,
	'upgrade-to-yearly-no': 'Nein, ich spende einmalig {{amount}}',
	'upgrade-to-yearly-yes': 'Ja, ich spende {{amount}} jährlich',
	'campaign-day-only-n-days': 'Heute sind es nur noch {{days}} Tage bis zum Ende unserer Spendenkampagne.',
	'custom-amount-placeholder': 'Wahlbetrag',
	'upgrade-to-yearly-header': 'Bitte spenden Sie {{amount}} jährlich!',

	'prefix-days-left': 'Nur noch',

	'visitors-vs-donors-sentence': 'Über {{millionImpressionsPerDay}} Millionen Mal wird unser Spendenaufruf täglich angezeigt, aber nur rund {{totalNumberOfDonors}} Menschen haben bisher gespendet.',
	'visitors-vs-donors-sentence-last-year': 'Über {{millionImpressionsPerDay}} Millionen Mal wird unser Spendenaufruf täglich angezeigt, aber nur rund {{totalNumberOfDonors}} Menschen haben bisher gespendet – das sind sogar {{fewerDonorsThanLastYear}} weniger als letztes Jahr.',
	'payment-bank-transfer': 'Überweisung',
	'skip-link': 'Weiter zum Formular',
	'form-label': 'Spenden Formular',
	'form-error': 'Bitte Formular vervollständigen',
	'progress-today': 'Heute:',
	'progress-drama': 'Letztes Jahr bereits:',
	'amount-missing': 'Uns fehlen noch {{amount}}',
	'upsell-once': 'Einmalig',
	'upsell-yearly': 'Jährlich',
	'upsell-next-year': '2027',
	'upsell-2-years': '2028',
	'upsell-3-years': '2029',
	'upsell-reminder': 'erneute<br>Errinnerung',
	'upsell-automatic': 'automatisch<br>&amp; zuverlässig',
	'upsell-second-heading': '1 von 10 macht es sich leicht.',
	'upsell-risk': 'Sie gehen kein Risiko ein: Jederzeit formlos zu sofort kündbar.',
};

export default messages;
