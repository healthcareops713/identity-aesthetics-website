<?php
/**
 * Plugin Name: IA Book page
 * Description: Serves the standalone booking page at /book (replaces WordPress's automatic /book -> /book-consultation
 *              redirect). Page lives in wp-content/uploads/ia-media/book/book.html. Query strings such as
 *              ?location=conroe|houston|fulshear|katy|tele are read by the page itself. Added 2026-12-07.
 */
if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

add_action(
	'template_redirect',
	function () {
		$path = strtolower( (string) wp_parse_url( isset( $_SERVER['REQUEST_URI'] ) ? wp_unslash( $_SERVER['REQUEST_URI'] ) : '', PHP_URL_PATH ) );
		if ( '/book' !== rtrim( $path, '/' ) ) {
			return;
		}
		$file = WP_CONTENT_DIR . '/uploads/ia-media/book/book.html';
		if ( ! is_readable( $file ) ) {
			return;
		}
		$html = file_get_contents( $file );
		$tag  = '<script async src="https://www.googletagmanager.com/gtag/js?id=G-JJ81V1HVJQ"></script>'
			. '<script>window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag("js",new Date());gtag("config","G-JJ81V1HVJQ");gtag("config","AW-978541177");</script>'
			. '<link rel="canonical" href="' . esc_url( home_url( '/book' ) ) . '">';
		$html = preg_replace( '#</title>#', '</title>' . "\n" . $tag, $html, 1 );
		status_header( 200 );
		header( 'Content-Type: text/html; charset=utf-8' );
		echo $html; // phpcs:ignore WordPress.Security.EscapeOutput -- trusted static page from uploads.
		exit;
	},
	-100
);
