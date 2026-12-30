/**
 * The text read from the files sent.
 */
export interface OcrPredictResponse {
    /** One entry for each image, page, file or zone sent, in the order sent. By default each entry is a string, with line breaks as \n and tables as HTML. With new_line=1 each entry is an array of strings, one for each line. For a text CAPTCHA the string is the code. */
    OCRText: OcrPredictResponse.OcrText.Item[];
}
export declare namespace OcrPredictResponse {
    type OcrText = OcrText.Item[];
    namespace OcrText {
        type Item = 
        /**
         * The text of one image, page, file or zone. Line breaks are \n and tables are HTML. */
        string
        /**
         * The text of one image, page, file or zone split into lines. Returned when new_line=1. */
         | string[];
    }
}
