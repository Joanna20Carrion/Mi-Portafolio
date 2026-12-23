export const SITE_URL = "https://joanna20carrion.github.io/Mi-Portafolio";

export const links = {
  email: "joannacarrion14@gmail.com",
  linkedin: "https://www.linkedin.com/in/joanna-carrion-perez/",
  github: "https://github.com/Joanna20Carrion",
  scholar: "https://scholar.google.com/citations?user=99Dxn9IAAAAJ",
  cv: "/cv/CV_Joanna_Carrion_Perez.pdf",
};

const gh = (repo: string) => `https://github.com/Joanna20Carrion/${repo}`;

export const repos = {
  reprogramaciones: gh("Reprogramaciones-COES"),
  cmg: gh("CMG-Despacho-Ejecutado-COES"),
  bdSein: gh("BD-Despacho-SEIN"),
  demanda: gh("Grafico-de-Demanda-Maxima"),
  trolls: gh("Dashboard-Cuentas-Trol-IRA"),
  oficios: gh("Generador-Oficios-usando-Streamlit"),
  powerbi: gh("PowerBI_Dashboards"),
  benchmark: gh("Clasificacion-de-Imagenes-con-Redes-Neuronales-y-Modelos-Preentrenados"),
  classifier: gh("Custom-Image-Classifier"),
  dogs: gh("Dog-Breed-Classification-Using-Pretrained-Models"),
  handkey: gh("VirtualHandKey-Teclado-Virtual-por-Gestos-de-Manos"),
  voice: gh("Reconocimiento-de-Voz-con-Redes-Neuronales-y-Transformada-Wavelet"),
  bottles: gh("Sistema-de-Deteccion-y-Clasificacion-de-Botellas-con-MATLAB"),
};

export const publicationUrls = {
  rexe: "https://revistas.ucsc.cl/index.php/rexe/article/view/2861",
  ieee: "https://ieeexplore.ieee.org/document/10221177",
  bani: "https://repositorio.ucv.edu.pe/handle/20.500.12692/106756",
  scopus: "https://acortar.link/dP4Pfj",
  redalyc: "https://www.redalyc.org/journal/270/27071219009/html/",
  press: "https://www.lavozrevistainternacional.org/ediciones/educacion/joanna-carrion-investigacion-e-innovacion",
};
