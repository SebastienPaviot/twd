# twd: HTML template to image

Render an **HTML/CSS template to a PNG image** from Node.js, with placeholders filled in at render time. Handy for social cards, banners or thumbnails that you design in plain HTML.

![Example output](image.png)

It uses [node-html-to-image](https://github.com/frinyvonnick/node-html-to-image), which renders the page in headless Chrome (Puppeteer) and fills the `{{title}}` and `{{description}}` placeholders with Handlebars.

## Usage

Requires Node.js 18 or later.

```
npm install
node t2i.js "My title" "My description" output.png
```

All three arguments are optional; without them the script writes `image.png` with sample text.

## Customize the template

Edit `template.html`: it is a normal HTML page with its own CSS. Use `{{title}}` and `{{description}}` wherever the text should go. To add more fields, add them to the `content` object in `t2i.js`.

## License

[MIT](LICENSE) © Sébastien Paviot
