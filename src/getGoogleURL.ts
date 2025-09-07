import dotenv from 'dotenv';
dotenv.config();

function getGoogleURL() {
  const rootUrl = "https://accounts.google.com/o/oauth2/v2/auth";

  const options: Record<string, string> = {
    redirect_uri: process.env['GOOGLE_REDIRECT_URL'] as string,
    client_id: process.env['GOOGLE_CLIENT_ID'] as string,
    access_type: "offline",
    response_type: "code",
    prompt: "consent",
    scope: [
      "https://www.googleapis.com/auth/userinfo.profile",
      "https://www.googleapis.com/auth/userinfo.email",
    ].join(" "),
  };

  const qs = new URLSearchParams(options);

  return `${rootUrl}?${qs.toString()}`;
}

export{ getGoogleURL };