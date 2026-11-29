$(document).ready(function() {
    function loadTasks() {
        let filter = $("#filter").val();
        let url = "http://localhost:3003/tasks";

        if (filter === "completed") {
            url += "?completed=true";
        } else if (filter !== "all") {
            url += "?priority=" + filter;
        }

        $("#taskList").html("Loading...");
        $("#message").text("");

        $.ajax({
            url: url,
            type: "GET",
            success: function(tasks) {
                $("#taskList").empty();

                if (tasks.length === 0) {
                    $("#taskList").text("No tasks found.");
                } else {
                    $.each(tasks, function(index, task) {
                        let div = $("<div>").addClass("task");

                        let title = $("<h3>").text(task.title);
                        let priority = $("<p>").text("Priority: " + task.priority);
                        let label = $("<label>").text("Completed: ");
                        let checkbox = $("<input>")
                            .attr("type", "checkbox")
                            .prop("checked", task.completed)
                            .on("change", function() {
                                updateTask(task.id, $(this));
                            });

                        label.append(checkbox);
                        div.append(title, priority, label);
                        $("#taskList").append(div);
                    });
                }
            },
            error: function() {
                $("#taskList").text("Unable to load tasks.");
            }
        });
    }

    function updateTask(id, checkbox) {
        let oldStatus = !checkbox.prop("checked");
        let newStatus = checkbox.prop("checked");

        $.ajax({
            url: "http://localhost:3003/tasks/" + id,
            type: "PATCH",
            contentType: "application/json",
            data: JSON.stringify({
                completed: newStatus
            }),
            success: function() {
                $("#message").text("Task status updated successfully.");
            },
            error: function() {
                checkbox.prop("checked", oldStatus);
                $("#message").text("Unable to update task status.");
            }
        });
    }

    $("#filter").change(function() {
        loadTasks();
    });

    loadTasks();
});