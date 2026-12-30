import type * as core from "../../core/index.js";
import * as errors from "../../errors/index.js";
import type * as ApifreaksApi from "../index.js";
export declare class BadGatewayError extends errors.ApifreaksApiError {
    readonly body: ApifreaksApi.BadGatewayErrorBody;
    constructor(body: ApifreaksApi.BadGatewayErrorBody, rawResponse?: core.RawResponse);
}
