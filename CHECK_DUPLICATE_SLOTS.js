// ==========================================
// 🔍 DUPLICATE SLOTS DIAGNOSTIC TOOL
// ==========================================
// Run this in browser console (F12 -> Console)
// to check for duplicate slots in Firestore
// ==========================================

async function checkForDuplicateSlots() {
    console.log('🔍 Checking for duplicate slots in Firestore...\n');

    try {
        const slotsSnapshot = await db.collection('slots').get();
        const slotsByKey = new Map();
        const duplicates = [];

        slotsSnapshot.forEach((doc) => {
            const data = doc.data();
            const key = `${data.date}_${data.sport}_${data.timeRange}`;

            if (slotsByKey.has(key)) {
                duplicates.push({
                    key: key,
                    ids: [slotsByKey.get(key), doc.id],
                    data: data
                });
            } else {
                slotsByKey.set(key, doc.id);
            }
        });

        if (duplicates.length === 0) {
            console.log('✅ No duplicate slots found!');
            console.log(`Total slots in database: ${slotsSnapshot.size}`);
        } else {
            console.error(`❌ Found ${duplicates.length} duplicate slots:`);
            duplicates.forEach((dup, index) => {
                console.log(`\n${index + 1}. ${dup.key}`);
                console.log(`   Document IDs: ${dup.ids.join(', ')}`);
            });

            console.log('\n💡 To fix: Run deleteDuplicateSlots() to remove duplicates');
        }

    } catch (error) {
        console.error('Error checking for duplicates:', error);
    }
}

async function deleteDuplicateSlots() {
    console.log('🗑️ Deleting duplicate slots...\n');

    try {
        const slotsSnapshot = await db.collection('slots').get();
        const slotsByKey = new Map();
        const toDelete = [];

        slotsSnapshot.forEach((doc) => {
            const data = doc.data();
            const key = `${data.date}_${data.sport}_${data.timeRange}`;

            if (slotsByKey.has(key)) {
                // Keep the first one, delete this duplicate
                toDelete.push(doc.id);
                console.log(`🗑️ Marking for deletion: ${doc.id} (${key})`);
            } else {
                slotsByKey.set(key, doc.id);
            }
        });

        if (toDelete.length === 0) {
            console.log('✅ No duplicates to delete!');
            return;
        }

        // Delete in batches
        const batch = db.batch();
        toDelete.forEach(id => {
            batch.delete(db.collection('slots').doc(id));
        });

        await batch.commit();
        console.log(`\n✅ Deleted ${toDelete.length} duplicate slots!`);
        console.log('🔄 Refresh your page to see the changes.');

    } catch (error) {
        console.error('Error deleting duplicates:', error);
    }
}

// USAGE:
// 1. First check for duplicates:
//    checkForDuplicateSlots()
//
// 2. If duplicates found, delete them:
//    deleteDuplicateSlots()
