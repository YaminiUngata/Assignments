const fs=require('fs');
const Handlebars=require('handlebars');

const data=JSON.parse(fs.readFileSync('data.json', 'utf-8'));

const templateString = `
<products>
  {{#each this}}
  <product>
    <baseId>{{baseId}}</baseId>
    <isActive>{{isActive}}</isActive>

    {{#if contentType}}
    <contentType>
      {{#each contentType}}
        <contentTypeValue>{{this.value}}</contentTypeValue>
      {{/each}}
    </contentType>
    {{/if}}

    {{#if feature}}
    <features>
      {{#each feature}}
        <feature>{{this}}</feature>
      {{/each}}
    </features>
    {{/if}}

    {{#if searchTerms}}
    <searchTerms>
      {{#each searchTerms}}
        <searchTermValue>{{this}}</searchTermValue>
      {{/each}}
    </searchTerms>
    {{/if}}

    {{#if childProducts}}
    <childProducts>
      {{#each childProducts}}
      <childProduct>
        <baseId>{{baseId}}</baseId>
        <isActive>{{isActive}}</isActive>

        {{#if feature}}
        <features>
          {{#each feature}}
            <feature>{{this}}</feature>
          {{/each}}
        </features>
        {{/if}}

        {{#if searchTerms}}
        <searchTerms>
          {{#each searchTerms}}
            <searchTermValue>{{this}}</searchTermValue>
          {{/each}}
        </searchTerms>
        {{/if}}

      </childProduct>
      {{/each}}
    </childProducts>
    {{/if}}

  </product>
  {{/each}}
</products>
`;


const template = Handlebars.compile(templateString);
const xmlOutput = template(data);
fs.writeFileSync('output.xml', xmlOutput.trim());
console.log('XML generated successfully! Check output.xml');
