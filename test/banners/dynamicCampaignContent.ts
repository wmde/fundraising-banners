import type { DynamicContent } from '@src/utils/DynamicContent/DynamicContent';
import type { DateAndTime } from '@src/utils/DynamicContent/DateAndTime';

export function newDynamicContent(): DynamicContent {
	return {
		campaignDaySentence: '',
		currentDate: '',
		getCurrentDateAndTime(): DateAndTime {
			return { currentDate: '', currentTime: '' };
		},
		currentDayName: '',
		daysLeftSentence: 'daysLeftSentence',
		daysPassedSentence: 'daysPassedSentence',
		donorsNeededSentence: '',
		goalDonationSum: '',
		remainingDonationSum: '',
		overallImpressionCount: 0,
		progressBarContent: {
			percentageTowardsTarget: 42,
			donationTarget: 'donationTarget',
			donationTargetAmount: 'donationTargetAmount',
			amountDonated: 'amountDonated',
			amountDonatedInCents: 4242,
			amountNeeded: 'amountNeeded',
			isLateProgress: true,
			dramaText: 'alarm!',
			percentageThroughCampaign: 33
		},
		visitorsVsDonorsSentence: '',
		averageDonation: '',
		dramaText: 'alarm!'
	};
}
