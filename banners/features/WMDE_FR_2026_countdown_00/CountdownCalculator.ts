export interface CountdownCalculator {
	getSecondsUntilEnd: () => string;
}

export default class DateCountdownCalculator implements CountdownCalculator {

	private readonly _endDate: Date;

	public constructor( endDate: Date ) {
		this._endDate = endDate;
	}

	public getSecondsUntilEnd(): string {
		let seconds = Math.floor( ( this._endDate.getTime() - Date.now() ) / 1000 );

		const hours = Math.floor( seconds / 3600 );
		seconds %= 3600;

		const minutes = Math.floor( seconds / 60 );
		seconds %= 60;

		return `${ this.padNumber( hours ) }:${ this.padNumber( minutes ) }:${ this.padNumber( seconds ) }`;
	}

	private padNumber( num: number ): string {
		return num.toString().padStart( 2, '0' );
	}
}
