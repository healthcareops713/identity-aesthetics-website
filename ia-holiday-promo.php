<?php
/**
 * Plugin Name: IA Holiday Promo landing page
 * Description: Serves the standalone Holiday Promo landing page at /holiday-promo (Google ad destination)
 *              with a 200 response and no redirect. Page and media live in
 *              wp-content/uploads/ia-media/holiday-promo/. Offer ends Dec 24, 2026: take down or update after that.
 *              Added 2026-12-07.
 */
if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

add_action(
	'template_redirect',
	function () {
		$path = strtolower( (string) wp_parse_url( isset( $_SERVER['REQUEST_URI'] ) ? wp_unslash( $_SERVER['REQUEST_URI'] ) : '', PHP_URL_PATH ) );
		if ( '/holiday-promo' !== rtrim( $path, '/' ) ) {
			return;
		}
		$file = WP_CONTENT_DIR . '/uploads/ia-media/holiday-promo/holiday-promo.html';
		if ( ! is_readable( $file ) ) {
			return;
		}
		$html = file_get_contents( $file );
		$base = content_url( '/uploads/ia-media/holiday-promo/' );
		// Media files live with the page in uploads, so point the two file-name references at their full addresses.
		$html = str_replace(
			array( 'poster="IAPLLC-promoVid.jpg"', 'data-src="IAPLLC-promoVid.mp4"' ),
			array( 'poster="' . esc_url( $base . 'IAPLLC-promoVid.jpg' ) . '"', 'data-src="' . esc_url( $base . 'IAPLLC-promoVid.mp4' ) . '"' ),
			$html
		);
		// Site analytics + Google Ads tag (same IDs as the rest of the site) so ad clicks and visits are measured.
		$tag = '<script async src="https://www.googletagmanager.com/gtag/js?id=G-JJ81V1HVJQ"></script>'
			. '<script>window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag("js",new Date());gtag("config","G-JJ81V1HVJQ");gtag("config","AW-978541177");</script>'
			. '<link rel="canonical" href="' . esc_url( home_url( '/holiday-promo' ) ) . '">';
		$html = preg_replace( '#</title>#', '</title>' . "\n" . $tag, $html, 1 );
		status_header( 200 );
		header( 'Content-Type: text/html; charset=utf-8' );
		header( 'X-Robots-Tag: index, follow' );
		echo $html; // phpcs:ignore WordPress.Security.EscapeOutput -- trusted static page from uploads.
		exit;
	},
	-100
);
