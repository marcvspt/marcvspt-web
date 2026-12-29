import { copyFile, mkdir } from 'node:fs/promises';

// Lista cerrada para conservar enlaces externos sin publicar imágenes de futuros borradores.
/** @type {[string, string, string[]][]} */
const archives = [
  ['analisis-vmem', 'img/blog/forense/vmem/', ['ftk1.webp', 'ftk2.webp', 'ftk3.webp', 'vmem.webp', 'volatility2-imageinfo.webp', 'volatility2-psxview.webp', 'volatility3.webp']],
  ['arreglar-error-404-torbrowser-launcher', 'img/blog/solutions/torbrowser/', ['error404.webp', 'installed.webp', 'solved.webp', 'source-code.webp', 'torbrowser.webp']],
  ['arreglar-error-xlrd.biffh.XLRDError-Excel-xlsx-file-not-supported', 'img/blog/solutions/windows-exploit-suggester/', ['error-1.webp', 'error-2.webp', 'fix-1.webp', 'fix-2.webp', 'Windows-Exploit-Suggester.webp']],
  ['certificado-ssl-autofirmado-apache2-nginx', 'img/blog/configs/certssl/', ['advertencia-certssl-apache2.webp', 'advertencia-certssl-nginx.webp', 'certssl.webp', 'redireccion-ip-apache2.webp', 'redireccion-ip-nginx.webp', 'redireccion-www-apache2.webp', 'redireccion-www-nginx.webp', 'revproxy-nginx.webp', 'virtualhost-subdomain-apache2.webp', 'virtualhost-subdomain-nginx.webp', 'web-docker.webp', 'webssl-apache2.webp', 'webssl-nginx.webp']],
  ['desplegar-proyecto-astro-dokploy', 'img/blog/infraestructura/astro-dokploy/', ['adaptador-nodejs.webp', 'astro-dokploy.webp', 'astro-ssg-desplegado.webp', 'astro-ssr-desplegado.webp', 'astro-static.webp', 'dokploy-build-type.webp', 'dokploy-deploy-build-ssg.webp', 'dokploy-deploy-build-ssr.webp', 'dokploy-provider.webp', 'host-publicacion-astro.webp', 'host-publicacion-dokploy-env.webp', 'puerto-defecto-astro.webp', 'puerto-defecto-dokploy-ssr.webp', 'puerto-dokploy-env-ssg.webp', 'puerto-dokploy-env-ssr.webp', 'script-start.webp']],
  ['instalar-librewolf-parrot-derivados-debian', 'img/blog/configs/librewolf/', ['installed.webp', 'librewolf.webp', 'not-found.webp', 'search-found.webp', 'url-dist.webp']],
  ['instalar-qtile-pip3-derivados-debian', 'img/blog/configs/qtile/', ['customized.webp', 'instaled.webp']],
  ['middleware-sqli', 'img/blog/tools/middleware/', ['middleware.webp']],
  ['writeup-maquina-pc-hackthebox', 'img/blog/writeups/pc/', ['http2-error.webp', 'no-suid.webp', 'pc.webp', 'pyload.webp', 'suid.webp']],
  ['writeup-maquina-sandworm-hackthebox', 'img/blog/writeups/sandworm/', ['sandworm.webp', 'ssa-contact.webp', 'ssa-gpgdecoder.webp', 'ssa-gpgkey.webp', 'ssa-guide.webp', 'ssa-ssti-detection.webp', 'ssa-ssti-id-res.webp', 'ssa-ssti-id.webp', 'ssa-ssti-revshell.webp', 'ssa-ssti.webp', 'ssa-verify.webp', 'ssa-web.webp']],
  ['casi-un-ano-de-cve-en-30-dias-que-esta-pasando', 'img/blog/ciberseguridad/', ['cve-2025-2026.svg']],
  ['el-futuro-de-la-ciberseguridad', 'img/blog/ciberseguridad/', ['parches-en-caliente.svg']],
];

/** @type {import('astro').AstroIntegration} */
export default {
  name: 'legacy-blog-images',
  hooks: {
    'astro:build:done': async ({ dir }) => {
      for (const [article, path, files] of archives) {
        const destination = new URL(path, dir);
        await mkdir(destination, { recursive: true });
        for (const file of files) {
          const source = new URL(`../../src/data/blog/${article}/${file}`, import.meta.url);
          await copyFile(source, new URL(file, destination));
        }
      }
    },
  },
};
