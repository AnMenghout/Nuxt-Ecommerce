export const handleError = (error: any) => {
  const genrealMessage = "An unexpected error occured";
  let statusCode = 500;
  let statusMessage = "unexpected error";
  let message = genrealMessage;
  let data = undefined;

  if (error.response) {
    statusCode = error.response.status;
    statusMessage = error.response.statusText;
    if (error.response._data) {
      data =
        error.response._data && error.response.error
          ? error.response.error
          : undefined;
      message =
        error.response._data && error.response._data.message
          ? error.response._data.message
          : genrealMessage;
    }
  }
  return {
    statusCode,
    statusMessage,
    message,
    data,
  };
};
