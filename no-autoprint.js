// mdbook's print.html calls window.print() on load. mdbook-pdf prints the same page through
// headless Chrome, which then fails with "Page is already being printed". Skip the automatic
// print dialog in headless Chrome only, so readers can still print the hosted page.
if (/HeadlessChrome/.test(navigator.userAgent)) {
    window.print = function () {};
}
