class Response {
  constructor(status, code, success, message, data = null, err = null) {
    this.status = status;      // HTTP status code
    this.code = code;          // custom response code
    this.success = success;    // true/false
    this.message = message;    // human-readable message
    this.data = data;          // optional data
    this.err = err;            // optional error details
  }
}

module.exports = {
  // success response
  successResponse: (code, message, data) => {
    return new Response(200, code, true, message, data);
  },
  // server - error response
  serverError: (code, message, data, err) => {
    return new Response(500, code, false, message, data, err);
  },
  //existing error
  validationError: (code, message, data, err) => {
    return new Response(422, code, false, message, data, err);
  },
  //invalid error
  failAuthorization: (code, message, data, err) => {
    return new Response(401, code, false, message, data, err);
  },
  //not found
  notFound: (code, message, data, err) => {
    return new Response(404, code, false, message, data, err);
  },
  //middleware error msg
  // Auth / token specific responses
  authFail: (code, message, data, err) => {
    return new Response(401, code, false, message, data, err);
  },

  forbidden: (code, message, data, err) => {
    return new Response(403, code, false, message, data, err);
  },
};