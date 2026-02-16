const { createClient } = require('@supabase/supabase-js');

const supabaseUrl = 'https://cxggrcheklkoesqzzhhj.supabase.co';
const supabaseKey = 'sb_publishable_ENgcMZV_n_fCYPjxwggM3Q_vRDpxX_H'.trim();

const supabase = createClient(supabaseUrl, supabaseKey);

async function checkCounts() {
    console.log("Fetching registrations...");
    const { data, error } = await supabase
        .from('registrations')
        .select('event_id');

    if (error) {
        console.error('Error fetching data:', error);
        return;
    }

    const counts = {};
    data.forEach(r => {
        counts[r.event_id] = (counts[r.event_id] || 0) + 1;
    });

    console.log('--- Registration Counts per Event ID ---');
    console.table(counts);
}

checkCounts();
