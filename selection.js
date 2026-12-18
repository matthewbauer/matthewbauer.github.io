var selection = -1;
window.addEventListener("keydown", function (e) {
    if (e.ctrlKey || e.metaKey || e.altKey || e.defaultPrevented) {
        return;
    }
    var target = e.target;
    if (target && (target.isContentEditable ||
                   /^(INPUT|TEXTAREA|SELECT)$/.test(target.tagName))) {
        return;
    }
    var li = document.getElementsByTagName("li");
    var prevSelection = selection;
    switch (e.key) {
    case "Enter":
        if (!(selection in li)) {
            return;
        }
        var link = li[selection].getElementsByClassName("name")[0];
        if (!link) {
            return;
        }
        var win = window.open(link.href, "_blank");
        if (win) {
            win.focus();
        }
        return;
    case "j":
        if (selection < li.length) {
            selection += 1;
        }
        break;
    case "k":
        if (selection > -1) {
            selection -= 1;
        }
        break;
    default:
        return;
    }
    if (selection in li) {
        li[selection].classList.add("focused");
        if (prevSelection in li) {
            li[prevSelection].classList.remove("focused");
        }
        li[selection].scrollIntoView({ block: "nearest" });
    } else {
        selection = prevSelection;
    }
});
