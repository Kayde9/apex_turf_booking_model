// ==========================================
// 🗑️ DELETE DUPLICATE SLOTS - RUN THIS NOW
// ==========================================
// Copy this entire code and paste in browser console (F12)
// ==========================================

async function deleteDuplicateSlots() {
    console.log('🔍 Checking for duplicate slots...\n');

    try {
        // Get all slots
        const slotsSnapshot = await db.collection('slots').get();
        console.log(`📊 Total slots in database: ${slotsSnapshot.size}`);

        // Track unique slots by date_sport_timeRange
        const uniqueSlots = new Map();
        const duplicatesToDelete = [];

        slotsSnapshot.forEach((doc) => {
            const data = doc.data();
            const key = `${data.date}_${data.sport}_${data.timeRange}`;

            if (uniqueSlots.has(key)) {
                // This is a duplicate - mark for deletion
                duplicatesToDelete.push({
                    id: doc.id,
                    key: key
                });
                console.log(`🗑️ Duplicate found: ${key} (ID: ${doc.id})`);
            } else {
                // First occurrence - keep it
                uniqueSlots.set(key, doc.id);
            }
        });

        if (duplicatesToDelete.length === 0) {
            console.log('\n✅ No duplicates found! Database is clean.');
            return;
        }

        console.log(`\n⚠️ Found ${duplicatesToDelete.length} duplicate slots`);
        console.log(`✅ Will keep ${uniqueSlots.size} unique slots`);

        // Delete duplicates in batches (Firestore limit is 500 per batch)
        const batchSize = 500;
        let deleted = 0;

        for (let i = 0; i < duplicatesToDelete.length; i += batchSize) {
            const batch = db.batch();
            const batchItems = duplicatesToDelete.slice(i, i + batchSize);

            batchItems.forEach(item => {
                batch.delete(db.collection('slots').doc(item.id));
            });

            await batch.commit();
            deleted += batchItems.length;
            console.log(`🗑️ Deleted ${deleted}/${duplicatesToDelete.length} duplicates...`);
        }

        console.log(`\n✅ SUCCESS! Deleted ${deleted} duplicate slots!`);
        console.log(`📊 Remaining slots: ${uniqueSlots.size}`);
        console.log('\n🔄 Please refresh your page to see the changes.');

    } catch (error) {
        console.error('❌ Error:', error);
    }
}

// Run the cleanup
deleteDuplicateSlots();
