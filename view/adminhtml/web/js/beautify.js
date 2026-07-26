define([
    'jquery',
    'beautify',
    'beautifyConfig'
], function ($, beautify, beautifyConfig) {
    'use strict';

    return () => {
        $(() => {
            // Read the payloads from the (HTML-escaped) blockquotes rendered by the
            // template instead of receiving them as raw JSON injected into a <script>
            // block. This keeps the stored request/response out of any executable
            // context (they are only ever emitted through the PHP Escaper).
            const sources = {
                'request-body': $('.unformatted-data blockquote').eq(0).text(),
                'request-response': $('.unformatted-data blockquote').eq(1).text()
            };

            $.each(sources, (index, raw) => {
                let value = raw;

                try {
                    value = JSON.parse(raw);
                } catch (e) {
                    value = raw;
                }

                const dataJson = JSON.stringify(value);

                $(`.${index}`).text(`"${index}":` + beautify.js_beautify(dataJson, beautifyConfig));
            });

            $('.beauty').on('click', () => {
                $('.formatted-data').toggle();
                $('.unformatted-data').toggle();
                $('.beauty').toggle();
            });
        });
    };
});
