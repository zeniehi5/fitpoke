import { IS_ANDROID, IS_IOS } from "@/features/share/device";

const IS_KAKAOTALK_MOBILE =
  /KAKAOTALK/i.test(navigator.userAgent) && (IS_IOS || IS_ANDROID);

/**
 * 바깥 링크의 a 태그 속성. 카카오톡 안의 브라우저는 새 창 링크도 같은 화면에서 열어
 * 우리 화면이 사라지므로, 기본 브라우저(Safari, Chrome 등)에서 열도록 카카오톡 전용 주소로 감싼다.
 */
export const externalLinkProps = (url: string) =>
  IS_KAKAOTALK_MOBILE
    ? { href: `kakaotalk://web/openExternal?url=${encodeURIComponent(url)}` }
    : { href: url, target: "_blank", rel: "noopener noreferrer" };
