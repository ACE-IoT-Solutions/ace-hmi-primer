<script setup lang="ts">
import { ref } from "vue";
import type { LabSnapshot, WriteState } from "../lib/lab";
import type { LabPresentation } from "../lib/lab-presentation";
import { useTemperatureUnits } from "../lib/units";
import WorkstationTargetControl from "./WorkstationTargetControl.vue";
const props = defineProps<{
  snapshot: LabSnapshot;
  presentation: LabPresentation;
}>();
const target = defineModel<number>("target", { required: true });
const emit = defineEmits<{
  state: [value: WriteState];
  acknowledge: [id: string];
}>();
const units = useTemperatureUnits();
const open = ref(false);
</script>
<template>
  <div class="lab-actions-example" :class="`actions-${presentation}`">
    <div class="action-readings">
      <template v-if="presentation !== 'default'"
        ><div>
          <span>{{
            snapshot.stale
              ? "Retained supply temperature"
              : "Measured supply temperature"
          }}</span
          ><strong>{{ units.temperature(snapshot.actual) }}</strong>
        </div>
        <div>
          <span>Controller-accepted target</span
          ><strong>{{ units.temperature(target) }}</strong>
        </div></template
      >
      <div v-else>
        <span>SAT CONTROL</span><strong>{{ units.temperature(target) }}</strong>
      </div>
      <button
        aria-label="Open supply temperature controller"
        @click="open = !open"
      >
        {{
          open
            ? "Hide controller"
            : presentation === "default"
              ? "ADJUST SETPOINT"
              : "Review a temperature target change"
        }}
      </button>
    </div>
    <div
      v-if="presentation !== 'default'"
      class="action-write-state"
      role="status"
    >
      <strong>Write {{ snapshot.writeState.phase }}</strong
      ><span>{{ snapshot.writeState.message }}</span
      ><small
        >A controller acknowledgement does not prove a physical temperature
        response.</small
      >
    </div>
    <div v-show="open" class="action-controller">
      <WorkstationTargetControl
        v-model:target="target"
        :snapshot="snapshot"
        @state="emit('state', $event)"
        @close="open = false"
      />
    </div>
    <section v-if="snapshot.alarms.length" class="ws-panel action-alarm-list">
      <div class="ws-panel-heading">
        <strong>Alarm and maintenance records</strong
        ><span>Acknowledge does not clear a condition</span>
      </div>
      <div class="ws-table-scroll">
        <table>
          <thead>
            <tr>
              <th>Priority</th>
              <th>Equipment / condition</th>
              <th>State</th>
              <th>Recognition</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="alarm in snapshot.alarms" :key="alarm.id">
              <td>
                {{
                  alarm.kind === "alarm"
                    ? alarm.priority.toUpperCase()
                    : "MAINTENANCE"
                }}
              </td>
              <td>{{ alarm.equipment }} · {{ alarm.message }}</td>
              <td>{{ alarm.active ? "ACTIVE" : "INACTIVE" }}</td>
              <td>
                <button
                  v-if="alarm.kind === 'alarm'"
                  :disabled="alarm.acknowledged"
                  @click="emit('acknowledge', alarm.id)"
                >
                  {{
                    alarm.acknowledged ? "Acknowledged" : "Acknowledge"
                  }}</button
                ><span v-else>Maintenance queue</span>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </section>
  </div>
</template>
<style scoped>
.action-readings {
  display: flex;
  flex-wrap: wrap;
  gap: 1.5rem;
  align-items: center;
  padding: 1.3rem;
  background: #f6f8fa;
}
.action-readings > div {
  flex: 1;
  min-width: 170px;
}
.action-readings span {
  display: block;
  font-size: 0.8rem;
}
.action-readings strong {
  font-size: 2rem;
  display: block;
}
.action-write-state {
  display: grid;
  gap: 0.4rem;
  padding: 1rem 1.3rem;
  border: 1px solid #a8b2b8;
  background: #f6f8fa;
}
.action-write-state small {
  font-size: 0.8rem;
}
.action-controller {
  padding: 1rem 0;
}
.action-alarm-list {
  margin-top: 1rem;
}
.actions-default .action-readings {
  background: radial-gradient(ellipse at top, #244d81, #0d1d35);
  color: #d4f6ff;
  text-shadow: 0 0 15px #58d8ff66;
}
.actions-default .action-readings strong {
  font-size: 4rem;
}
.actions-compromise .action-readings {
  background: linear-gradient(135deg, #12304a, #335f82);
  color: #f0f8ff;
  border: 1px solid #9ec6e4;
}
.actions-compromise .action-write-state {
  border-left: 4px solid #5488ab;
}
</style>
