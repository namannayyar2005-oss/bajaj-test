const USER_ID = "namannayyar_08082005";
const EMAIL = "naman1337.be23@chitkarauniversity.edu.in";
const ROLL = "2311981337";

function isValid(str) {
    return /^[A-Z]->[A-Z]$/.test(str);
}

function processData(data) {
    let invalidEntries = [];
    let duplicateEdges = [];

    let seenEdges = new Set();
    let graph = {};
    let indegree = {};
    let nodes = new Set();
    let childParent = {};

    for (let item of data) {
        item = item.trim();
        if (!isValid(item)) {
            invalidEntries.push(item);
            continue;
        }
        let [parent, child] = item.split("->");
        if (parent === child) {
            invalidEntries.push(item);
            continue;
        }
        if (seenEdges.has(item)) {
            if (!duplicateEdges.includes(item)){
                duplicateEdges.push(item);
            }

            continue;
        }
        seenEdges.add(item);
        if (childParent[child]) {
            continue;
        }
        childParent[child] = parent;
        if (!graph[parent]){
            graph[parent] = [];
        }
        graph[parent].push(child);
        nodes.add(parent);
        nodes.add(child);
        indegree[child] = (indegree[child] || 0) + 1;
        if (!(parent in indegree)){
            indegree[parent] = indegree[parent] || 0;
        }
    }

    let visitedGlobal = new Set();
    let hierarchies = [];
    let totalTrees = 0;
    let totalCycles = 0;
    let largestDepth = 0;
    let largestTreeRoot = "";
    let roots = [];

    for (let node of nodes) {
        if (indegree[node] === 0)
            roots.push(node);
    }

    roots.sort();
    function buildTree(node, visiting, visited) {
        if (visiting.has(node)){
            return { cycle: true };
        }

        visiting.add(node);
        let obj = {};
        let maxDepth = 1;
        let children = graph[node] || [];
        children.sort();

        for (let child of children) {
            let res = buildTree(child, visiting, visited);
            if (res.cycle){
                return { cycle: true };
            }

            obj[child] = res.tree;
            maxDepth = Math.max(maxDepth, res.depth + 1);
        }

        visiting.delete(node);
        visited.add(node);
        return {
            tree: obj,
            depth: maxDepth,
            cycle: false
        };
    }

    for (let root of roots) {
        if (visitedGlobal.has(root)){
            continue;
        }

        let visiting = new Set();
        let visited = new Set();
        let result = buildTree(root, visiting, visited);
        visited.forEach(x => visitedGlobal.add(x));

        if (result.cycle) {
            totalCycles++;
            hierarchies.push({
                root,
                tree: {},
                has_cycle: true
            });
        }
        else {
            totalTrees++;
            let treeObj = {};
            treeObj[root] = result.tree;
            hierarchies.push({
                root,
                tree: treeObj,
                depth: result.depth
            });

            if (
                result.depth > largestDepth ||
                (
                    result.depth === largestDepth &&
                    (largestTreeRoot === "" || root < largestTreeRoot)
                )
            ) {
                largestDepth = result.depth;
                largestTreeRoot = root;
            }
        }
    }

    for (let node of nodes) {
        if (visitedGlobal.has(node)){
            continue;
        }
        let visiting = new Set();
        let visited = new Set();

        let result = buildTree(node, visiting, visited);
        visited.forEach(x => visitedGlobal.add(x));

        if (result.cycle) {
            totalCycles++;
            hierarchies.push({
                root: node,
                tree: {},
                has_cycle: true
            });
        }
    }

    return {
        user_id: USER_ID,
        email_id: EMAIL,
        college_roll_number: ROLL,
        hierarchies,
        invalid_entries: invalidEntries,
        duplicate_edges: duplicateEdges,
        summary: {
            total_trees: totalTrees,
            total_cycles: totalCycles,
            largest_tree_root: largestTreeRoot
        }
    };
}

module.exports = { processData };