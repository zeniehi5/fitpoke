const UA = navigator.userAgent;

/** 아이패드 Safari 는 맥으로 표시되므로 터치 여부로 구분한다. */
export const IS_IOS =
  /iPhone|iPad|iPod/.test(UA) || (/Macintosh/.test(UA) && navigator.maxTouchPoints > 1);

export const IS_ANDROID = /Android/.test(UA);

/** 파일 내려받기가 막혀 있을 수 있는 앱 안의 브라우저 */
export const IS_IN_APP = /KAKAOTALK|Instagram|FBAN|FBAV|NAVER\(inapp|Line\//.test(UA);
