/** Visiteur simulé, développement local seulement.
    L'app publiée ne l'utilise pas : dès que CURSOR_APP_ID ou VERCEL est défini,
    le helper d'identité exige le jeton signé par Grok Build. */
export const DEV_VIEWER = {
  sub: "user:0",
  email: "",
  name: "David",
};
