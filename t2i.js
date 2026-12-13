// Author: Sébastien Paviot (https://github.com/SebastienPaviot)
// Renders template.html to a PNG image with node-html-to-image (headless Chrome).
//
// Usage: node t2i.js [title] [description] [output.png]

const fs = require('fs');
const nodeHtmlToImage = require('node-html-to-image');

const [title = 'title', description = 'A description on several lines, why not!', output = './image.png'] = process.argv.slice(2);

fs.readFile('./template.html', 'utf8', (err, html) => {
  if (err) {
    console.error('Could not read template.html:', err);
    process.exitCode = 1;
    return;
  }

  // {{title}} and {{description}} in the template are replaced by these values.
  nodeHtmlToImage({ output, html, content: { title, description } })
    .then(() => console.log(`Image created: ${output}`))
    .catch(error => {
      console.error('Could not create the image:', error);
      process.exitCode = 1;
    });
});
