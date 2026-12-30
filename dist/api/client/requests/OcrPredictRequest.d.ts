import type * as core from "../../../core/index.js";
import type * as ApifreaksApi from "../../index.js";
/**
 * @example
 *     {
 *         apiKey: "apiKey",
 *         model: "ocr-v1"
 *     }
 */
export interface OcrPredictRequest {
    /** Your API key */
    apiKey: string;
    /** `ocr-v1` is the general model for documents and photos (250 credits per request). `mini-ocr-v1` reads text CAPTCHAs (150 credits per request) and does not take PDFs, `page_range` or `zone`. */
    model: ApifreaksApi.OcrPredictRequestModel;
    /** URL of the image or PDF to read. Required when no `file` is sent. */
    url?: string;
    /** The pages of a PDF to read, as single pages, ranges or both separated by commas, such as `1,3,5-10`, or `allpages`. Only for PDFs sent to `ocr-v1`. */
    page_range?: string;
    /** The areas of a single image to read, in pixels, as `top:left:height:width` from the top-left corner. Separate several zones with commas. Only for single images sent to `ocr-v1`. */
    zone?: string;
    /** Set to 1 to split the text of each file into one string per line. */
    new_line?: number;
    /** An image (.png, .jpg, .jpeg, .bmp, .tiff, .gif, .pcx), a PDF, or a ZIP of images, sent in the multipart field named file. */
    file?: core.file.Uploadable | undefined;
}
