export type LangCode = 'en' | 'nl' | 'zh-cn';

export type DictionaryEntry = { [key in LangCode]?: string };
export type Dictionary = {
	[key: string]: DictionaryEntry;
};
