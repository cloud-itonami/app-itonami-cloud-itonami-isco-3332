import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { EventPlanningSession } from './EventPlanningSession.js';
import type {
  PropertyKeys as $PropertyKeys,
  ObjectTypeDefinition as $ObjectTypeDefinition,
  ObjectMetadata as $ObjectMetadata,
} from '@osdk/client';
import type {
  ObjectSet as $ObjectSet,
  Osdk as $Osdk,
  OsdkObject as $OsdkObject,
  PropertyValueWireToClient as $PropType,
  SingleLinkAccessor as $SingleLinkAccessor,
} from '@osdk/client';

export namespace EventAdvisorRecommendation {
  export type PropertyKeys =
    | 'adviceCategory'
    | 'confidenceScore'
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'generatedAt'
    | 'governanceStatus'
    | 'isActionable'
    | 'recommendationId'
    | 'sessionId'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly advisedSession: $SingleLinkAccessor<EventPlanningSession>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'AdviceCategory'
     */
    readonly adviceCategory: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ConfidenceScore'
     */
    readonly confidenceScore: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GeneratedAt'
     */
    readonly generatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IsActionable'
     */
    readonly isActionable: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RecommendationId'
     */
    readonly recommendationId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'SessionId'
     */
    readonly sessionId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<EventAdvisorRecommendation, EventAdvisorRecommendation.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof EventAdvisorRecommendation.Props = keyof EventAdvisorRecommendation.Props,
  > = $Osdk.Instance<EventAdvisorRecommendation, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof EventAdvisorRecommendation.Props = keyof EventAdvisorRecommendation.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface EventAdvisorRecommendation extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'EventAdvisorRecommendation';
  primaryKeyApiName: 'recommendationId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: EventAdvisorRecommendation.ObjectSet;
    props: EventAdvisorRecommendation.Props;
    linksType: EventAdvisorRecommendation.Links;
    strictProps: EventAdvisorRecommendation.StrictProps;
    requiredProps: 'recommendationId';
    apiName: 'EventAdvisorRecommendation';
    description: 'A recommendation produced by the Event Advisor during the advise phase of the state graph.';
    displayName: 'Event Advisor Recommendation';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      DomainGovernedArtifact: {};
    };
    inverseInterfaceMap: {
      DomainGovernedArtifact: {};
    };
    links: {
      advisedSession: $ObjectMetadata.Link<EventPlanningSession, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'recommendationId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'AdviceCategory'
       */
      adviceCategory: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ConfidenceScore'
       */
      confidenceScore: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GeneratedAt'
       */
      generatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IsActionable'
       */
      isActionable: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RecommendationId'
       */
      recommendationId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SessionId'
       */
      sessionId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.EventAdvisorRecommendation';
    status: 'ACTIVE';
    titleProperty: 'recommendationId';
    type: 'object';
    visibility: undefined;
  };
}

export const EventAdvisorRecommendation = {
  type: 'object',
  apiName: 'EventAdvisorRecommendation',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'recommendationId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.EventAdvisorRecommendation',
  },
} satisfies EventAdvisorRecommendation & { internalDoNotUseMetadata: { rid: string } } as EventAdvisorRecommendation;
