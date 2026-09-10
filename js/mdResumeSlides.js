

const { data } = require('./resumeData')
const { writeFileSync, readFileSync } = require('fs');

let out = [];
out.push('### Work Experience');
for (const job of data.work.jobs) {
    for (const R of job.roles) {
        out.push(`## ${job.employer}`);
        out.push(`### ${R.title}`);
        out.push(`${R.description}`);
        out.push('\n\n\n');
    }
}
console.log(out.join('\n'));
